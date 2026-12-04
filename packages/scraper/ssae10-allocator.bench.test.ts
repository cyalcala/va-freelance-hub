// SSAE-10 measured adversarial scaling.
//
// This is a MEASURED benchmark, not an extrapolation. Each size runs
// canonicalOrder + allocate once on an adversarially shaped candidate set and
// records wall time and heap delta. The 1,000,000 case only runs when
// SSAE10_BENCH_FULL=1 so CI stays fast; the committed report is produced by:
//
//   SSAE10_BENCH_FULL=1 bun test packages/scraper/ssae10-allocator.bench.test.ts
import { afterAll, describe, expect, it } from "bun:test";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  addResources,
  allocate,
  canonicalOrder,
  type Allocation,
  type Candidate,
  type Resources,
} from "./ssae10-allocator";

const REPORT_PATH = join(
  import.meta.dir,
  "..",
  "..",
  "docs",
  "evidence",
  "ssae10-scaling-2026-12-04",
  "results.json",
);

interface BenchResult {
  n: number;
  sortMs: number;
  allocateMs: number;
  heapDeltaMB: number;
  selected: number;
}

const FULL = process.env.SSAE10_BENCH_FULL === "1";
const results: BenchResult[] = [];

function round(value: number): number {
  return Number(value.toFixed(3));
}

/**
 * Adversarial shape: 90% of candidates share host 0, scores are heavily tied,
 * the top 10% are infeasible, and rows_read is exhausted early.
 */
function adversarialCandidates(n: number): Candidate[] {
  const cands = new Array<Candidate>(n);
  for (let i = 0; i < n; i += 1) {
    const infeasible = i % 10 === 0;
    cands[i] = {
      id: i,
      score: infeasible ? 1_000_000_000 + i : Math.floor(i / 10),
      host: infeasible ? 1 + (i % 7) : 0,
      feasible: !infeasible,
      cost: {
        requests: 1,
        rowsRead: 1 + (i % 3),
        rowsWritten: 1,
        aiUnits: 1,
      },
    };
  }
  return cands;
}

function adversarialBudget(n: number): Resources {
  return {
    requests: n * 4,
    rowsRead: Math.max(50, Math.floor(n * 0.001)),
    rowsWritten: n,
    aiUnits: n,
  };
}

function assertInvariants(
  n: number,
  ordered: Candidate[],
  allocation: Allocation,
  budget: Resources,
  kMax: number,
  hostCap: number,
): void {
  expect(allocation).not.toBeNull();
  expect(allocation.count).toBeLessThanOrEqual(kMax);
  expect(allocation.hostCounts.length).toBeGreaterThan(0);
  for (const count of allocation.hostCounts) {
    expect(count).toBeLessThanOrEqual(hostCap);
  }

  let used: Resources = { requests: 0, rowsRead: 0, rowsWritten: 0, aiUnits: 0 };
  let counted = 0;
  for (let i = 0; i < n; i += 1) {
    if (!allocation.selected[i]) continue;
    const c = ordered[i]!;
    expect(c.feasible).toBe(true);
    used = addResources(used, c.cost);
    counted += 1;
  }
  expect(counted).toBe(allocation.count);
  expect(used.requests).toBeLessThanOrEqual(budget.requests);
  expect(used.rowsRead).toBeLessThanOrEqual(budget.rowsRead);
  expect(used.rowsWritten).toBeLessThanOrEqual(budget.rowsWritten);
  expect(used.aiUnits).toBeLessThanOrEqual(budget.aiUnits);
}

function runBench(n: number): BenchResult {
  const heapBefore = process.memoryUsage().heapUsed;
  const cands = adversarialCandidates(n);
  const budget = adversarialBudget(n);
  const kMax = n;
  const hostCap = Math.max(1, Math.floor(n * 0.05));
  const hostSlots = 8;

  const sortStart = performance.now();
  const ordered = canonicalOrder(cands);
  const sortMs = performance.now() - sortStart;

  const allocateStart = performance.now();
  const allocation = allocate(ordered, budget, kMax, hostCap, hostSlots);
  const allocateMs = performance.now() - allocateStart;

  const heapDeltaMB = (process.memoryUsage().heapUsed - heapBefore) / (1024 * 1024);

  assertInvariants(n, ordered, allocation!, budget, kMax, hostCap);
  return {
    n,
    sortMs: round(sortMs),
    allocateMs: round(allocateMs),
    heapDeltaMB: round(heapDeltaMB),
    selected: allocation!.count,
  };
}

const sizes = [1_000, 10_000, 100_000];

describe("SSAE-10 measured adversarial scaling", () => {
  for (const n of sizes) {
    it(`N=${n}: canonicalOrder + allocate`, () => {
      results.push(runBench(n));
    });
  }

  if (FULL) {
    it("N=1000000: canonicalOrder + allocate", () => {
      results.push(runBench(1_000_000));
    });
  } else {
    it.skip("N=1000000 requires SSAE10_BENCH_FULL=1", () => {});
  }
});

afterAll(() => {
  if (!FULL) return;
  const report = {
    generatedBy: "packages/scraper/ssae10-allocator.bench.test.ts",
    runtime: "bun",
    version: Bun.version,
    nodeVersion: process.version,
    results,
  };
  mkdirSync(dirname(REPORT_PATH), { recursive: true });
  writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);
});
