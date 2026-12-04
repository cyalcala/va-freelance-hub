import { describe, expect, test } from "bun:test";
import {
  DORMANT_SKIP_HEARTBEAT_WINDOW_MINUTES,
  isDormantPolicySkip,
  isDormantSkipHeartbeatTick,
  selectFetchEventsToRecord,
} from "../src/lib/fetch-event-policy";

const row = (over: Record<string, unknown> = {}) => ({
  sourceId: "ashby:acme",
  complianceStatus: "needs_review",
  ok: true,
  skipped: true,
  count: 0,
  ...over,
});

describe("dormant policy skips (poll-storm fix)", () => {
  test("needs_review, paused and deprecated zero-yield skips are dormant", () => {
    for (const status of ["needs_review", "paused", "deprecated"]) {
      expect(isDormantPolicySkip(row({ complianceStatus: status }))).toBe(true);
    }
  });

  test("anything that touched the network or is allowed is never dormant", () => {
    expect(isDormantPolicySkip(row({ complianceStatus: "allowed" }))).toBe(false); // cadence/rotation skip
    expect(isDormantPolicySkip(row({ skipped: false }))).toBe(false); // a real fetch
    expect(isDormantPolicySkip(row({ skipped: undefined }))).toBe(false);
    expect(isDormantPolicySkip(row({ ok: false }))).toBe(false); // failures stay visible
    expect(isDormantPolicySkip(row({ count: 3 }))).toBe(false); // yield stays visible
    expect(isDormantPolicySkip(row({ complianceStatus: "diag" }))).toBe(false);
    expect(isDormantPolicySkip(row({ complianceStatus: "lock" }))).toBe(false);
  });

  test("heartbeat tick is exactly the first window of each UTC day", () => {
    expect(DORMANT_SKIP_HEARTBEAT_WINDOW_MINUTES).toBe(10);
    expect(isDormantSkipHeartbeatTick("2026-12-04T00:00:00.000Z")).toBe(true);
    expect(isDormantSkipHeartbeatTick("2026-12-04T00:09:59.999Z")).toBe(true);
    expect(isDormantSkipHeartbeatTick("2026-12-04T00:10:00.000Z")).toBe(false);
    expect(isDormantSkipHeartbeatTick("2026-12-04T23:59:59.999Z")).toBe(false);
    expect(isDormantSkipHeartbeatTick("2026-12-04T12:05:00.000Z")).toBe(false);
    // Unparseable clocks fail toward recording (evidence over economy).
    expect(isDormantSkipHeartbeatTick("not-a-date")).toBe(true);
  });

  test("a 10-minute cron hits exactly one heartbeat tick per day", () => {
    let hits = 0;
    const start = Date.parse("2026-12-04T00:00:00.000Z");
    for (let i = 0; i < 144; i++) {
      if (isDormantSkipHeartbeatTick(new Date(start + i * 600_000).toISOString())) hits++;
    }
    expect(hits).toBe(1);
  });

  test("off-heartbeat ticks drop only dormant skips and keep order", () => {
    const real = row({ sourceId: "we-work-remotely", complianceStatus: "allowed", skipped: false, count: 4 });
    const cadence = row({ sourceId: "remotive", complianceStatus: "allowed" });
    const dormantA = row({ sourceId: "ashby:a" });
    const failed = row({ sourceId: "ashby:b", ok: false, skipped: false });
    const dormantB = row({ sourceId: "breezy:c", complianceStatus: "paused" });
    const input = [real, dormantA, cadence, failed, dormantB];
    const out = selectFetchEventsToRecord(input, "2026-12-04T03:10:00.000Z");
    expect(out.toRecord).toEqual([real, cadence, failed]);
    expect(out.suppressedDormant).toBe(2);
    // Conservation: nothing is invented or lost silently.
    expect(out.toRecord.length + out.suppressedDormant).toBe(input.length);
  });

  test("heartbeat tick records everything", () => {
    const input = [row(), row({ complianceStatus: "paused" }), row({ complianceStatus: "allowed", skipped: false })];
    const out = selectFetchEventsToRecord(input, "2026-12-04T00:03:00.000Z");
    expect(out.toRecord).toEqual(input);
    expect(out.suppressedDormant).toBe(0);
  });
});

describe("scrape route event writer applies the dormant-skip policy", () => {
  async function run(observedAt: string, results: Record<string, unknown>[]) {
    const { recordSourceFetchEvents } = await import("../src/pages/api/cron/scrape");
    const inserted: Record<string, unknown>[] = [];
    const db = { insert: () => ({ values: async (batch: Record<string, unknown>[]) => { inserted.push(...batch); } }) };
    const outcome = await recordSourceFetchEvents(db as any, results, observedAt);
    return { inserted, outcome };
  }
  const results = [
    row({ sourceId: "we-work-remotely", sourceName: "WWR", complianceStatus: "allowed", skipped: false, count: 5 }),
    ...Array.from({ length: 48 }, (_, i) => row({ sourceId: `ashby:t${i}`, sourceName: `t${i}` })),
    row({ sourceId: "breezy:x", sourceName: "x", complianceStatus: "paused" }),
  ];

  test("off-heartbeat tick writes only the real fetch", async () => {
    const { inserted, outcome } = await run("2026-12-04T05:20:00.000Z", results);
    expect(inserted.map((e) => e.sourceId)).toEqual(["we-work-remotely"]);
    expect(outcome).toMatchObject({ attempted: 1, recorded: 1, failedBatches: 0, suppressedDormant: 49 });
  });

  test("daily heartbeat tick still writes every source once", async () => {
    const { inserted, outcome } = await run("2026-12-04T00:00:30.000Z", results);
    expect(inserted).toHaveLength(50);
    expect(outcome).toMatchObject({ attempted: 50, recorded: 50, suppressedDormant: 0 });
  });
});
