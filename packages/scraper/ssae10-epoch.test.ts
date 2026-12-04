// SSAE-10 ∘ MATH-02 epoch admission / backpressure tests.
//
// Proved reference: proofs/vfh-math-lean/VfhMathWave2.lean (qstep, qrun,
// alloc_respects_bounded_admission, qstep_nonincreasing, qstep_slack,
// qrun_drains, qstep_no_slack) and crates/vfh-math-core/src/queue.rs.
import { describe, expect, it } from "bun:test";
import { nextQueueDepth } from "../../scripts/ci/queue-metrics";
import {
  MAX_DUE_WORK_PER_EPOCH,
  allocate,
  allocateEpoch,
  backlogStep,
  boundedAdmission,
  canonicalOrder,
  type Candidate,
  type Resources,
} from "./ssae10-allocator";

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

function zero(): Resources {
  return { requests: 0, rowsRead: 0, rowsWritten: 0, aiUnits: 0 };
}

function randomInstance(rng: () => number): {
  cands: Candidate[];
  budget: Resources;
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
    hostCap: intBelow(rng, hostSlots + 3),
    hostSlots,
  };
}

describe("SSAE-10 boundedAdmission", () => {
  it("matches the Math-02 fixture vectors", () => {
    expect(MAX_DUE_WORK_PER_EPOCH).toBe(200);
    expect(boundedAdmission(5000, 200)).toBe(200);
    expect(boundedAdmission(12, 200)).toBe(12);
    expect(boundedAdmission(0, 200)).toBe(0);
    expect(boundedAdmission(200, 200)).toBe(200);
    expect(boundedAdmission(5000, MAX_DUE_WORK_PER_EPOCH)).toBe(200);
  });

  it("rejects negative and non-safe-integer input", () => {
    expect(() => boundedAdmission(-1, 200)).toThrow(RangeError);
    expect(() => boundedAdmission(12, -200)).toThrow(RangeError);
    expect(() => boundedAdmission(1.5, 200)).toThrow(RangeError);
    expect(() => boundedAdmission(12, Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
    expect(() => boundedAdmission(Number.NaN, 200)).toThrow(RangeError);
    expect(() => boundedAdmission(12, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe("SSAE-10 backlogStep", () => {
  it("equals nextQueueDepth with completions = boundedAdmission(backlog+arrivals, cap)", () => {
    const rng = mulberry32(0x4d415448);
    for (let trial = 0; trial < 2000; trial += 1) {
      const cap = intBelow(rng, 500);
      const backlog = intBelow(rng, 1000);
      const arrivals = intBelow(rng, 1000);
      const served = boundedAdmission(backlog + arrivals, cap);
      const step = backlogStep(cap, backlog, arrivals);
      expect(step.served).toBe(served);
      expect(step.backlog).toBe(nextQueueDepth(backlog, arrivals, served));
      expect(step.backlog).toBe(backlog + arrivals - step.served);
    }
  });

  it("rejects negative, non-safe-integer, and overflowing inputs", () => {
    expect(() => backlogStep(-1, 0, 0)).toThrow(RangeError);
    expect(() => backlogStep(200, -1, 0)).toThrow(RangeError);
    expect(() => backlogStep(200, 0, -1)).toThrow(RangeError);
    expect(() => backlogStep(1.5, 0, 0)).toThrow(RangeError);
    expect(() => backlogStep(200, Number.MAX_SAFE_INTEGER, 1)).toThrow(RangeError);
    expect(() => backlogStep(200, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER)).toThrow(
      RangeError,
    );
  });

  it("never increases the backlog while arrivals stay within the cap", () => {
    const rng = mulberry32(0x51a6);
    for (let trial = 0; trial < 500; trial += 1) {
      const cap = intBelow(rng, 300);
      let backlog = intBelow(rng, 2000);
      const epochs = 1 + intBelow(rng, 200);
      for (let e = 0; e < epochs; e += 1) {
        const arrivals = intBelow(rng, cap + 1);
        const next = backlogStep(cap, backlog, arrivals).backlog;
        expect(next).toBeLessThanOrEqual(backlog);
        backlog = next;
      }
    }
  });

  it("drains to zero within n epochs when arrivals + delta <= cap", () => {
    const rng = mulberry32(0xd4a1);
    for (let trial = 0; trial < 500; trial += 1) {
      const cap = intBelow(rng, 400);
      if (cap === 0) continue;
      const delta = 1 + intBelow(rng, cap);
      const n = 1 + intBelow(rng, 100);
      let backlog = intBelow(rng, n * delta + 1);
      expect(backlog).toBeLessThanOrEqual(n * delta);
      for (let e = 0; e < n; e += 1) {
        const arrivals = intBelow(rng, cap - delta + 1);
        expect(arrivals + delta).toBeLessThanOrEqual(cap);
        backlog = backlogStep(cap, backlog, arrivals).backlog;
      }
      expect(backlog).toBe(0);
    }
  });

  it("never decreases the backlog when arrivals >= cap", () => {
    const rng = mulberry32(0x6e6f);
    for (let trial = 0; trial < 500; trial += 1) {
      const cap = intBelow(rng, 300);
      let backlog = intBelow(rng, 2000);
      const epochs = 1 + intBelow(rng, 200);
      for (let e = 0; e < epochs; e += 1) {
        const arrivals = cap + intBelow(rng, 500);
        const next = backlogStep(cap, backlog, arrivals).backlog;
        expect(next).toBeGreaterThanOrEqual(backlog);
        backlog = next;
      }
    }
  });
});

describe("SSAE-10 allocateEpoch", () => {
  it("selects at most min(due, epochCap) and equals allocate with kMax = min", () => {
    const rng = mulberry32(0xec4010);
    for (let trial = 0; trial < 500; trial += 1) {
      const instance = randomInstance(rng);
      const ordered = canonicalOrder(instance.cands);
      const due = intBelow(rng, ordered.length + 5);
      const epochCap = intBelow(rng, ordered.length + 5);
      const epoch = allocateEpoch(
        ordered,
        instance.budget,
        due,
        epochCap,
        instance.hostCap,
        instance.hostSlots,
      );
      const kMax = Math.min(due, epochCap);
      const direct = allocate(
        ordered,
        instance.budget,
        kMax,
        instance.hostCap,
        instance.hostSlots,
      );
      expect(epoch).toEqual(direct);
      expect(epoch).not.toBeNull();
      expect(epoch!.count).toBeLessThanOrEqual(kMax);
      expect(epoch!.count).toBeLessThanOrEqual(due);
      expect(epoch!.count).toBeLessThanOrEqual(epochCap);
    }
  });
});
