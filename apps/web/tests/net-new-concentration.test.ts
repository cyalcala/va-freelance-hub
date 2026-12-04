import { describe, expect, it } from "bun:test";
import { applyNetNewConcentration } from "../src/lib/net-new-concentration";

interface Item {
  sourceId?: string | null;
  id: number;
}

function items(sourceId: string | null | undefined, count: number, offset = 0): Item[] {
  return Array.from({ length: count }, (_, index) => ({ sourceId, id: offset + index }));
}

function sourceCounts(rows: Item[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const sourceId = typeof row.sourceId === "string" && row.sourceId.trim() ? row.sourceId : "unattributed";
    counts.set(sourceId, (counts.get(sourceId) ?? 0) + 1);
  }
  return counts;
}

describe("applyNetNewConcentration", () => {
  it("off returns the identical arrays and an empty report", () => {
    const selected = items("we-work-remotely", 3);
    const deferred = items("remotive", 2, 10);
    const result = applyNetNewConcentration(
      { selected, deferred },
      { activeTotal: 2498, bySource: [{ sourceId: "we-work-remotely", count: 1849 }] },
      "off",
    );
    expect(result.selected).toBe(selected);
    expect(result.deferred).toBe(deferred);
    expect(result.report).toEqual([]);
  });

  it("admit everything with UNKNOWN status below the 100-item minimum", () => {
    const selected = items("we-work-remotely", 10);
    const deferred = items("remotive", 4, 20);
    const result = applyNetNewConcentration(
      { selected, deferred },
      { activeTotal: 50, bySource: [{ sourceId: "we-work-remotely", count: 40 }] },
      "enforce",
    );
    expect(result.selected).toEqual(selected);
    expect(result.deferred).toEqual(deferred);
    expect(result.report).toHaveLength(1);
    expect(result.report[0]).toEqual({
      sourceId: "we-work-remotely",
      family: "we-work-remotely",
      ready: 10,
      allowed: 10,
      status: "UNKNOWN",
    });
  });

  it("blocks an over-ceiling source and defers its items in enforce mode", () => {
    const selected = [...items("we-work-remotely", 50), ...items("remotive", 10, 100)];
    const inventory = {
      activeTotal: 2498,
      bySource: [{ sourceId: "we-work-remotely", count: 1849 }],
    };

    const enforced = applyNetNewConcentration({ selected, deferred: [] }, inventory, "enforce");
    expect(enforced.selected).toHaveLength(10);
    expect(enforced.selected.every((item) => item.sourceId === "remotive")).toBe(true);
    expect(enforced.deferred).toHaveLength(50);
    expect(enforced.deferred.every((item) => item.sourceId === "we-work-remotely")).toBe(true);

    const blocked = enforced.report.find((row) => row.sourceId === "we-work-remotely");
    expect(blocked).toEqual({
      sourceId: "we-work-remotely",
      family: "we-work-remotely",
      ready: 50,
      allowed: 0,
      status: "BLOCKED",
    });
    const other = enforced.report.find((row) => row.sourceId === "remotive");
    expect(other?.status).toBe("ALLOWED");
    expect(other?.allowed).toBe(10);

    const shadow = applyNetNewConcentration({ selected, deferred: [] }, inventory, "shadow");
    expect(shadow.selected).toBe(selected);
    expect(shadow.deferred).toEqual([]);
    expect(shadow.report).toEqual(enforced.report);
  });

  it("keeps the 1/4 source ceiling after admitting against a compliant board", () => {
    const inventoryRows = ["a", "b", "c", "d", "e"].map((sourceId) => ({ sourceId, count: 200 }));
    const selected = [...items("a", 100), ...items("b", 100, 1000), ...items("c", 100, 2000)];
    const result = applyNetNewConcentration(
      { selected, deferred: [] },
      { activeTotal: 1000, bySource: inventoryRows },
      "enforce",
    );

    expect(result.selected.length).toBeLessThan(selected.length);
    const admitted = sourceCounts(result.selected);
    const finalTotal = 1000 + result.selected.length;
    for (const [sourceId, start] of inventoryRows.map((row) => [row.sourceId, row.count] as const)) {
      expect(start * 4).toBeLessThanOrEqual(1000);
      const finalCount = start + (admitted.get(sourceId) ?? 0);
      expect(finalCount * 4).toBeLessThanOrEqual(finalTotal);
    }
  });

  it("shares the 2/5 family ceiling across source ids via running counts", () => {
    const selected = [
      ...items("a:x", 500),
      ...items("a:y", 500, 1000),
      ...items("a:z", 100, 2000),
    ];
    const result = applyNetNewConcentration(
      { selected, deferred: [] },
      { activeTotal: 1000, bySource: [] },
      "enforce",
    );

    expect(result.report.map((row) => [row.sourceId, row.family, row.allowed, row.status])).toEqual([
      ["a:x", "a", 333, "ALLOWED"],
      ["a:y", "a", 333, "ALLOWED"],
      ["a:z", "a", 0, "BLOCKED"],
    ]);

    const admitted = sourceCounts(result.selected);
    const familyTotal = (admitted.get("a:x") ?? 0) + (admitted.get("a:y") ?? 0) + (admitted.get("a:z") ?? 0);
    const finalTotal = 1000 + result.selected.length;
    expect(familyTotal * 5).toBeLessThanOrEqual(2 * finalTotal);
  });
});
