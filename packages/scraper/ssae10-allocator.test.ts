// SSAE-10 parity + invariant tests.
//
// The proved reference is crates/vfh-math-core/src/allocator.rs. The JSON
// fixture is emitted by crates/vfh-math-core/examples/emit_ssae10_vectors.rs;
// this test never re-derives the Rust values, it only checks the port agrees.
import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import {
  addResources,
  allocate,
  canonicalOrder,
  fits,
  mayAdmit,
  precedes,
  type Allocation,
  type Candidate,
  type Resources,
} from "./ssae10-allocator";

interface Vector {
  candidates: Candidate[];
  budget: Resources;
  kMax: number;
  hostCap: number;
  hostSlots: number;
  expected: {
    count: number | null;
    selected: boolean[] | null;
    hostCounts: number[] | null;
  };
}

interface Vectors {
  allocate: Vector[];
}

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/ssae10-vectors.json", import.meta.url), "utf8"),
) as Vectors;

function zero(): Resources {
  return { requests: 0, rowsRead: 0, rowsWritten: 0, aiUnits: 0 };
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function intBelow(rng: () => number, bound: number): number {
  return Math.floor(rng() * bound);
}

function shuffle<T>(rng: () => number, input: readonly T[]): T[] {
  const out = [...input];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = intBelow(rng, i + 1);
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

function randomInstance(rng: () => number): {
  cands: Candidate[];
  budget: Resources;
  kMax: number;
  hostCap: number;
  hostSlots: number;
} {
  const hostSlots = 1 + intBelow(rng, 6);
  const n = intBelow(rng, 40);
  const baseId = intBelow(rng, 1_000_000);
  const cands: Candidate[] = [];
  for (let i = 0; i < n; i += 1) {
    cands.push({
      id: baseId + i,
      score: intBelow(rng, 100),
      host: intBelow(rng, hostSlots),
      feasible: rng() < 0.8,
      cost: {
        requests: intBelow(rng, 16),
        rowsRead: intBelow(rng, 16),
        rowsWritten: intBelow(rng, 16),
        aiUnits: intBelow(rng, 16),
      },
    });
  }
  return {
    cands,
    budget: {
      requests: intBelow(rng, 120),
      rowsRead: intBelow(rng, 120),
      rowsWritten: intBelow(rng, 120),
      aiUnits: intBelow(rng, 120),
    },
    kMax: intBelow(rng, n + 3),
    hostCap: intBelow(rng, hostSlots + 3),
    hostSlots,
  };
}

function checkInvariants(
  ordered: Candidate[],
  allocation: Allocation,
  budget: Resources,
  kMax: number,
  hostCap: number,
): void {
  const used = allocation.selected.reduce<Resources>((acc, isSelected, i) => {
    return isSelected ? addResources(acc, ordered[i]!.cost) : acc;
  }, zero());
  expect(used.requests).toBeLessThanOrEqual(budget.requests);
  expect(used.rowsRead).toBeLessThanOrEqual(budget.rowsRead);
  expect(used.rowsWritten).toBeLessThanOrEqual(budget.rowsWritten);
  expect(used.aiUnits).toBeLessThanOrEqual(budget.aiUnits);
  expect(allocation.count).toBeLessThanOrEqual(kMax);

  const perHost = new Array<number>(allocation.hostCounts.length).fill(0);
  let count = 0;
  for (let i = 0; i < ordered.length; i += 1) {
    if (!allocation.selected[i]) continue;
    const c = ordered[i]!;
    expect(c.feasible).toBe(true);
    count += 1;
    perHost[c.host]! += 1;
  }
  expect(allocation.count).toBe(count);
  expect(allocation.hostCounts).toEqual(perHost);
  for (const h of perHost) expect(h).toBeLessThanOrEqual(hostCap);
}

describe("SSAE-10 parity with allocator.rs vectors", () => {
  it("emits a non-trivial fixture", () => {
    expect(vectors.allocate.length).toBeGreaterThanOrEqual(40);
  });

  it("allocate matches every emitted vector exactly", () => {
    for (const vector of vectors.allocate) {
      const result = allocate(
        vector.candidates,
        vector.budget,
        vector.kMax,
        vector.hostCap,
        vector.hostSlots,
      );
      if (vector.expected.count === null) {
        expect(result).toBeNull();
        continue;
      }
      expect(result).not.toBeNull();
      expect(result!.count).toBe(vector.expected.count);
      expect(result!.selected).toEqual(vector.expected.selected);
      expect(result!.hostCounts).toEqual(vector.expected.hostCounts);
    }
  });
});

describe("SSAE-10 helper semantics", () => {
  it("fits treats an over-budget accumulator as a hard false", () => {
    const budget = { requests: 5, rowsRead: 5, rowsWritten: 5, aiUnits: 5 };
    expect(fits(zero(), budget, budget)).toBe(true);
    expect(fits({ ...zero(), requests: 6 }, zero(), budget)).toBe(false);
    expect(fits(zero(), { ...zero(), aiUnits: 6 }, budget)).toBe(false);
  });

  it("addResources is componentwise and guards unsafe inputs", () => {
    expect(
      addResources(
        { requests: 1, rowsRead: 2, rowsWritten: 3, aiUnits: 4 },
        { requests: 5, rowsRead: 6, rowsWritten: 7, aiUnits: 8 },
      ),
    ).toEqual({ requests: 6, rowsRead: 8, rowsWritten: 10, aiUnits: 12 });
    expect(() => addResources({ ...zero(), requests: -1 }, zero())).toThrow(RangeError);
    expect(() =>
      addResources({ ...zero(), rowsRead: Number.MAX_SAFE_INTEGER + 1 }, zero()),
    ).toThrow(RangeError);
  });

  it("precedes is a strict total order on (score desc, id asc)", () => {
    expect(precedes(2, 9, 1, 0)).toBe(true);
    expect(precedes(1, 0, 2, 9)).toBe(false);
    expect(precedes(5, 1, 5, 2)).toBe(true);
    expect(precedes(5, 2, 5, 1)).toBe(false);
    expect(precedes(5, 1, 5, 1)).toBe(false);
  });

  it("mayAdmit does not look at score", () => {
    const budget = { requests: 5, rowsRead: 5, rowsWritten: 5, aiUnits: 5 };
    expect(mayAdmit(true, zero(), zero(), budget, 0, 1, 0, 1)).toBe(true);
    expect(mayAdmit(false, zero(), zero(), budget, 0, 1, 0, 1)).toBe(false);
    expect(mayAdmit(true, zero(), zero(), budget, 1, 1, 0, 1)).toBe(false);
    expect(mayAdmit(true, zero(), zero(), budget, 0, 1, 1, 1)).toBe(false);
  });

  it("allocate rejects unordered, duplicate, and out-of-range input", () => {
    const budget = { requests: 50, rowsRead: 50, rowsWritten: 50, aiUnits: 50 };
    const cand = (id: number, score: number, host = 0): Candidate => ({
      id,
      score,
      host,
      feasible: true,
      cost: zero(),
    });
    expect(allocate([cand(1, 5), cand(2, 6)], budget, 9, 9, 1)).toBeNull();
    expect(allocate([cand(1, 5), cand(1, 5)], budget, 9, 9, 1)).toBeNull();
    expect(allocate([cand(1, 5, 2)], budget, 9, 9, 2)).toBeNull();
    expect(allocate([cand(1, 5)], budget, 9, 9, 0)).toBeNull();
  });
});

describe("SSAE-10 seeded property checks", () => {
  it("holds every global invariant over 500 random instances", () => {
    const rng = mulberry32(0x5aae10);
    for (let trial = 0; trial < 500; trial += 1) {
      const instance = randomInstance(rng);
      const ordered = canonicalOrder(shuffle(rng, instance.cands));
      const allocation = allocate(
        ordered,
        instance.budget,
        instance.kMax,
        instance.hostCap,
        instance.hostSlots,
      );
      expect(allocation).not.toBeNull();
      checkInvariants(ordered, allocation!, instance.budget, instance.kMax, instance.hostCap);
    }
  });

  it("is invariant under input permutation after canonicalOrder", () => {
    const rng = mulberry32(0x0ddba11);
    for (let trial = 0; trial < 500; trial += 1) {
      const instance = randomInstance(rng);
      const first = canonicalOrder(instance.cands);
      const second = canonicalOrder(shuffle(rng, instance.cands));
      const a = allocate(
        first,
        instance.budget,
        instance.kMax,
        instance.hostCap,
        instance.hostSlots,
      );
      const b = allocate(
        second,
        instance.budget,
        instance.kMax,
        instance.hostCap,
        instance.hostSlots,
      );
      expect(b).toEqual(a);
    }
  });
});
