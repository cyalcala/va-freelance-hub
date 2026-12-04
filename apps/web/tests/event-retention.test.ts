import { describe, expect, test } from "bun:test";
import {
  EVENT_RETENTION_BATCH_SIZE,
  EVENT_RETENTION_MAX_BATCHES,
  pruneInBoundedBatches,
} from "../src/lib/event-retention";

/** Fake table: each call deletes min(limit, remaining). */
function table(rows: number) {
  let remaining = rows;
  const limits: number[] = [];
  return {
    limits,
    get remaining() { return remaining; },
    deleteBatch: async (limit: number) => {
      limits.push(limit);
      const n = Math.min(limit, remaining);
      remaining -= n;
      return n;
    },
  };
}

describe("bounded source_fetch_events retention", () => {
  test("defaults keep each statement small and the run bounded", () => {
    expect(EVENT_RETENTION_BATCH_SIZE).toBe(1000);
    expect(EVENT_RETENTION_MAX_BATCHES).toBe(25);
  });

  test("drains a daily backlog in batches and stops on a short batch", async () => {
    const t = table(14_175); // Dec 2 production volume
    const out = await pruneInBoundedBatches(t.deleteBatch);
    expect(out).toEqual({ ok: true, deleted: 14_175, batches: 15, capped: false });
    expect(t.limits.every((l) => l === 1000)).toBe(true);
    expect(t.remaining).toBe(0);
  });

  test("never issues more than maxBatches statements; remainder waits for the next run", async () => {
    const t = table(100_000);
    const out = await pruneInBoundedBatches(t.deleteBatch, { batchSize: 1000, maxBatches: 25 });
    expect(out).toEqual({ ok: true, deleted: 25_000, batches: 25, capped: true });
    expect(t.limits).toHaveLength(25);
  });

  test("empty table issues exactly one cheap statement", async () => {
    const t = table(0);
    expect(await pruneInBoundedBatches(t.deleteBatch)).toEqual({ ok: true, deleted: 0, batches: 1, capped: false });
  });

  test("exact multiple of batch size stops on the trailing empty batch", async () => {
    const t = table(2000);
    expect(await pruneInBoundedBatches(t.deleteBatch)).toEqual({ ok: true, deleted: 2000, batches: 3, capped: false });
  });

  test("a failing batch keeps earlier progress and reports the error instead of throwing", async () => {
    let calls = 0;
    const out = await pruneInBoundedBatches(async (limit) => {
      calls++;
      if (calls === 3) throw new Error("D1_ERROR: too many writes");
      return limit;
    });
    expect(out).toEqual({ ok: false, deleted: 2000, batches: 2, capped: false, error: "D1_ERROR: too many writes" });
  });

  test("garbage change counts are treated as zero and end the loop", async () => {
    const out = await pruneInBoundedBatches(async () => Number.NaN);
    expect(out).toEqual({ ok: true, deleted: 0, batches: 1, capped: false });
  });

  test("invalid options are clamped to at least one batch of one row", async () => {
    const t = table(5);
    const out = await pruneInBoundedBatches(t.deleteBatch, { batchSize: 0, maxBatches: 0 });
    expect(out).toEqual({ ok: true, deleted: 1, batches: 1, capped: true });
  });
});
