import { describe, expect, test } from "bun:test";
import { SQLiteSyncDialect } from "drizzle-orm/sqlite-core";
import { createPruneHandler, EVENT_RETENTION_DAYS } from "../src/pages/api/cron/prune";

const dialect = new SQLiteSyncDialect();
const NOW = Date.parse("2026-12-04T00:00:00.000Z");

function ctx(authorized = true) {
  return {
    request: new Request("https://remotejobs-ph.pages.dev/api/cron/prune", {
      method: "POST",
      headers: authorized ? { Authorization: "Bearer s3cret" } : {},
    }),
    locals: { runtime: { env: { PROXY_SECRET: "s3cret" } } },
  } as any;
}

function fakeDb(opts: { expiredRows: number; archiveError?: string; failDeleteOnCall?: number }) {
  let remaining = opts.expiredRows;
  let deleteCalls = 0;
  const statements: { sql: string; params: unknown[] }[] = [];
  return {
    statements,
    get remaining() { return remaining; },
    db: {
      async run(query: any) {
        const q = dialect.sqlToQuery(query);
        statements.push(q);
        if (/^\s*UPDATE/i.test(q.sql)) {
          if (opts.archiveError) throw new Error(opts.archiveError);
          return { meta: { changes: 2 } };
        }
        if (/^\s*DELETE/i.test(q.sql)) {
          deleteCalls++;
          if (deleteCalls === opts.failDeleteOnCall) throw new Error("D1_ERROR: simulated write failure");
          const limit = Number(q.params[q.params.length - 1]);
          const n = Math.min(limit, remaining);
          remaining -= n;
          return { meta: { changes: n } };
        }
        throw new Error(`unexpected statement: ${q.sql}`);
      },
    },
  };
}

describe("/api/cron/prune", () => {
  test("unauthorized calls never touch the database", async () => {
    const f = fakeDb({ expiredRows: 10 });
    const res = await createPruneHandler({ getDb: () => f.db as any, now: () => NOW })(ctx(false));
    expect(res.status).toBe(401);
    expect(f.statements).toHaveLength(0);
  });

  test("retention deletes in bounded LIMIT batches, never one unbounded DELETE", async () => {
    const f = fakeDb({ expiredRows: 14_175 });
    const res = await createPruneHandler({ getDb: () => f.db as any, now: () => NOW })(ctx());
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({
      success: true, mode: "soft-archive", deleted: 0, archivedHashDuplicates: 2, eventsDeleted: 14_175,
      eventRetention: { ok: true, batches: 15, capped: false, retentionDays: EVENT_RETENTION_DAYS },
    });
    const deletes = f.statements.filter((s) => /^\s*DELETE/i.test(s.sql));
    expect(deletes).toHaveLength(15);
    for (const d of deletes) {
      expect(d.sql).toMatch(/LIMIT \?/);
      expect(d.params[d.params.length - 1]).toBe(1000);
      expect(d.params[0]).toBe("2026-11-20T00:00:00.000Z"); // 14-day cutoff
    }
    expect(f.remaining).toBe(0);
  });

  test("a retention failure keeps the archive result and surfaces the real error", async () => {
    const f = fakeDb({ expiredRows: 5000, failDeleteOnCall: 2 });
    const res = await createPruneHandler({ getDb: () => f.db as any, now: () => NOW })(ctx());
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      archivedHashDuplicates: 2, eventsDeleted: 1000,
      eventRetention: { ok: false, deleted: 1000, batches: 1, error: "D1_ERROR: simulated write failure" },
    });
  });

  test("an archive failure is a 500 that names the stage and the D1 message", async () => {
    const f = fakeDb({ expiredRows: 0, archiveError: "D1_ERROR: no such column" });
    const res = await createPruneHandler({ getDb: () => f.db as any, now: () => NOW })(ctx());
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Internal Server Error", stage: "archive", detail: "D1_ERROR: no such column" });
    expect(f.statements.filter((s) => /^\s*DELETE/i.test(s.sql))).toHaveLength(0);
  });
});
