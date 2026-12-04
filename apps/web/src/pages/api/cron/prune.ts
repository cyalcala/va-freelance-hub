import type { APIRoute } from "astro";
import { getDb } from "@va-hub/db";
import { sql } from "drizzle-orm";
import { nowUtcIso } from "@/lib/time";
import { isAuthorized } from "@/lib/auth";
import { duplicateSurvivorSql } from "@/lib/prune-query";
import { d1Changes } from "@/lib/d1-result";
import { pruneInBoundedBatches } from "@/lib/event-retention";

export const prerender = false;

// 2026-07-04 major audit rewrite.
//
// The previous implementation hard-DELETEd rows, which violated the project's
// archive-only stale policy (ADR-001 posture: keep evidence, make mutations
// reversible) and caused two concrete failure modes:
//
// 1. Cross-company false positives: description_hash = sha256(title + first
//    1500 chars of description). Two different companies posting the same
//    generic title with an empty description collide, and one job was
//    permanently deleted.
// 2. Re-scrape churn: scrape dedup works against existing source_url rows.
//    Deleting a row whose URL still appears in a feed made the same job
//    re-insert as "new" on the next Hunter run, corrupting freshness data.
//
// This version only archives (is_active = 0), only considers ACTIVE rows,
// scopes the duplicate key to (description_hash, company) so distinct
// companies never collapse, and keeps the freshest feed-confirmed row visible.
// Archived rows keep their source_url in the table, so scrape dedup still
// recognizes them and does not re-insert.
//
// The old second pass (DELETE duplicates by source_url) was dead code —
// source_url has a UNIQUE index, so duplicates cannot exist — and was removed.

// 2026-12-04: retention of source_fetch_events now runs in bounded LIMIT
// batches (lib/event-retention) instead of one unbounded DELETE, and a
// retention failure no longer turns the whole run into a bare HTTP 500: the
// archive result is still returned with `eventRetention.ok = false` and the
// error text, so the workflow log shows the real D1 message.

// Cap retention to 14 days to keep D1 query scans lightweight.
export const EVENT_RETENTION_DAYS = 14;

function messageOf(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).slice(0, 500);
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

export function createPruneHandler(
  dependencies: { getDb?: typeof getDb; now?: () => number } = {},
): APIRoute {
  return async ({ request, locals }) => {
    const env = (locals.runtime?.env ?? (import.meta.env as unknown as ENV)) as ENV;

    // Rate-limit before auth so an attacker cannot brute-force the shared
    // secret at unlimited speed. No-op if the binding is absent.
    const rateLimiter = env?.API_RATE_LIMITER;
    if (rateLimiter) {
      const clientIp = request.headers.get("cf-connecting-ip") || "unknown";
      const { success } = await rateLimiter.limit({ key: `prune:${clientIp}` });
      if (!success) return json({ error: "Too Many Requests" }, 429);
    }

    if (!isAuthorized(request, env.PROXY_SECRET || env.CRON_SECRET)) {
      return json({ error: "Unauthorized" }, 401);
    }

    let db: ReturnType<typeof getDb>;
    let archived: number;
    try {
      db = (dependencies.getDb ?? getDb)(env);
      const archivedAt = nowUtcIso();
      const result = await db.run(sql`
        UPDATE \`opportunities\`
        SET \`is_active\` = 0, \`inactive_reason\` = 'duplicate-superseded', \`updated_at\` = ${archivedAt}
        WHERE \`is_active\` = 1
        AND \`description_hash\` IS NOT NULL
        AND \`id\` NOT IN (
          ${sql.raw(duplicateSurvivorSql)}
        )
      `);
      archived = d1Changes(result);
    } catch (error) {
      console.error("Prune API Error (archive stage):", error);
      // Caller is already authenticated with the cron secret; the message is
      // what makes a failure diagnosable from the workflow log.
      return json({ error: "Internal Server Error", stage: "archive", detail: messageOf(error) }, 500);
    }
    console.log(`[api/cron/prune] Archived ${archived} duplicate active rows (description_hash + company scoped). No rows deleted.`);

    const now = (dependencies.now ?? Date.now)();
    const eventCutoff = new Date(now - EVENT_RETENTION_DAYS * 24 * 60 * 60_000).toISOString();
    const eventRetention = await pruneInBoundedBatches(async (limit) => d1Changes(await db.run(sql`
      DELETE FROM \`source_fetch_events\`
      WHERE \`id\` IN (
        SELECT \`id\` FROM \`source_fetch_events\`
        WHERE \`timestamp\` < ${eventCutoff}
        ORDER BY \`timestamp\`
        LIMIT ${limit}
      )
    `)));
    if (eventRetention.ok) {
      console.log(`[api/cron/prune] Deleted ${eventRetention.deleted} source_fetch_events older than ${EVENT_RETENTION_DAYS} days in ${eventRetention.batches} batch(es)${eventRetention.capped ? " (cap reached; remainder next run)" : ""}.`);
    } else {
      console.error(`[api/cron/prune] Event retention stopped after ${eventRetention.deleted} rows: ${eventRetention.error}`);
    }

    return json({
      success: true,
      archivedHashDuplicates: archived,
      eventsDeleted: eventRetention.deleted,
      eventRetention: { ...eventRetention, retentionDays: EVENT_RETENTION_DAYS, cutoff: eventCutoff },
      deleted: 0,
      mode: "soft-archive",
    }, 200);
  };
}

export const POST: APIRoute = createPruneHandler();
