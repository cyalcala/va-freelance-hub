/**
 * SSAE-10 — deterministic constrained allocator kernel (TypeScript port).
 *
 * Proved reference: crates/vfh-math-core/src/allocator.rs (`fits`,
 * `add_resources`, `may_admit`, `precedes`, `allocate`). The port is a literal
 * translation; it does not re-derive the greedy policy.
 *
 * Candidates must be supplied strictly ordered by `precedes` (score descending,
 * id ascending, ids unique). Any other order, an out-of-range host, or an
 * out-of-range host slot count is rejected (`null`). Use `canonicalOrder` to
 * obtain that order before calling `allocate`.
 */

export interface Resources {
  requests: number;
  rowsRead: number;
  rowsWritten: number;
  aiUnits: number;
}

export interface Candidate {
  id: number;
  score: number;
  host: number;
  feasible: boolean;
  cost: Resources;
}

export interface Allocation {
  count: number;
  selected: boolean[];
  hostCounts: number[];
}

function assertSafeNonNegative(value: number, label: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`${label} must be a non-negative safe integer, got ${value}`);
  }
}

/** `used + cost <= budget` in every resource, without overflow. */
export function fits(used: Resources, cost: Resources, budget: Resources): boolean {
  return (
    used.requests <= budget.requests &&
    cost.requests <= budget.requests - used.requests &&
    used.rowsRead <= budget.rowsRead &&
    cost.rowsRead <= budget.rowsRead - used.rowsRead &&
    used.rowsWritten <= budget.rowsWritten &&
    cost.rowsWritten <= budget.rowsWritten - used.rowsWritten &&
    used.aiUnits <= budget.aiUnits &&
    cost.aiUnits <= budget.aiUnits - used.aiUnits
  );
}

/**
 * Componentwise sum. The Rust reference saturates at 2^64-1; that is unreachable
 * for safe integers, so a plain add is exact whenever `fits` held. Inputs are
 * still guarded so overflow from malformed callers cannot go unnoticed.
 */
export function addResources(a: Resources, b: Resources): Resources {
  assertSafeNonNegative(a.requests, "a.requests");
  assertSafeNonNegative(a.rowsRead, "a.rowsRead");
  assertSafeNonNegative(a.rowsWritten, "a.rowsWritten");
  assertSafeNonNegative(a.aiUnits, "a.aiUnits");
  assertSafeNonNegative(b.requests, "b.requests");
  assertSafeNonNegative(b.rowsRead, "b.rowsRead");
  assertSafeNonNegative(b.rowsWritten, "b.rowsWritten");
  assertSafeNonNegative(b.aiUnits, "b.aiUnits");
  return {
    requests: a.requests + b.requests,
    rowsRead: a.rowsRead + b.rowsRead,
    rowsWritten: a.rowsWritten + b.rowsWritten,
    aiUnits: a.aiUnits + b.aiUnits,
  };
}

/** One greedy admission decision. Score is deliberately not an input. */
export function mayAdmit(
  feasible: boolean,
  used: Resources,
  cost: Resources,
  budget: Resources,
  selected: number,
  kMax: number,
  hostCount: number,
  hostCap: number,
): boolean {
  return feasible && selected < kMax && hostCount < hostCap && fits(used, cost, budget);
}

/** Strict total order on (score desc, id asc). */
export function precedes(
  scoreA: number,
  idA: number,
  scoreB: number,
  idB: number,
): boolean {
  return scoreA > scoreB || (scoreA === scoreB && idA < idB);
}

/** Sort a copy of `cands` into the strict `precedes` order. */
export function canonicalOrder(cands: readonly Candidate[]): Candidate[] {
  return [...cands].sort((a, b) => {
    if (precedes(a.score, a.id, b.score, b.id)) return -1;
    if (precedes(b.score, b.id, a.score, a.id)) return 1;
    return 0;
  });
}

/**
 * Greedy single pass over a `precedes`-ordered candidate list. Returns the
 * allocation, or `null` when the input is not strictly ordered or a host index
 * is outside `[0, hostSlots)`.
 */
export function allocate(
  cands: readonly Candidate[],
  budget: Resources,
  kMax: number,
  hostCap: number,
  hostSlots: number,
): Allocation | null {
  const n = cands.length;
  if (!Number.isSafeInteger(hostSlots) || hostSlots < 0) return null;

  for (let i = 0; i < n; i += 1) {
    const c = cands[i]!;
    if (!Number.isSafeInteger(c.host) || c.host < 0 || c.host >= hostSlots) {
      return null;
    }
    if (i > 0 && !precedes(cands[i - 1]!.score, cands[i - 1]!.id, c.score, c.id)) {
      return null;
    }
  }

  const hostCounts = new Array<number>(hostSlots).fill(0);
  const selected = new Array<boolean>(n).fill(false);
  let used: Resources = { requests: 0, rowsRead: 0, rowsWritten: 0, aiUnits: 0 };
  let count = 0;

  for (let j = 0; j < n; j += 1) {
    const c = cands[j]!;
    const host = c.host;
    if (mayAdmit(c.feasible, used, c.cost, budget, count, kMax, hostCounts[host]!, hostCap)) {
      used = addResources(used, c.cost);
      count += 1;
      hostCounts[host] += 1;
      selected[j] = true;
    }
  }

  return { count, selected, hostCounts };
}

/**
 * MATH-02 — bounded per-epoch admission ceiling. Mirrors
 * `DEFAULT_POOL_CONFIG.maxDueWorkPerEpoch` in scripts/lake/candidate-pool.ts and
 * `MAX_DUE_WORK_PER_EPOCH` in crates/vfh-math-core/src/queue.rs.
 */
export const MAX_DUE_WORK_PER_EPOCH = 200;

/**
 * Bounded admission: admit at most `cap` of the `due` work this epoch.
 * A literal port of `queue::bounded_admission` (Lean `min`).
 */
export function boundedAdmission(due: number, cap: number): number {
  assertSafeNonNegative(due, "due");
  assertSafeNonNegative(cap, "cap");
  return Math.min(due, cap);
}

/**
 * One epoch of the MATH-02 backlog recurrence:
 * `served = min(backlog + arrivals, cap)`,
 * `backlog' = backlog + arrivals - served` (Lean `qstep`).
 *
 * `served` is the completions passed to `nextQueueDepth`, so this is exactly
 * `next_queue_depth backlog arrivals (bounded_admission (backlog+arrivals) cap)`.
 */
export function backlogStep(
  cap: number,
  backlog: number,
  arrivals: number,
): { backlog: number; served: number } {
  assertSafeNonNegative(cap, "cap");
  assertSafeNonNegative(backlog, "backlog");
  assertSafeNonNegative(arrivals, "arrivals");
  const total = backlog + arrivals;
  if (!Number.isSafeInteger(total)) {
    throw new RangeError("backlog + arrivals must be a safe integer");
  }
  const served = Math.min(total, cap);
  return { backlog: total - served, served };
}

/**
 * SSAE-10 allocator with MATH-02 epoch admission: the allocator's `kMax` is
 * `boundedAdmission(due, epochCap)`. Mirrors the Lean model theorem
 * `alloc_respects_bounded_admission` (a model result, tested here, not a proof of this TS code): never more than `due` or
 * `epochCap` candidates.
 */
export function allocateEpoch(
  cands: readonly Candidate[],
  budget: Resources,
  due: number,
  epochCap: number,
  hostCap: number,
  hostSlots: number,
): Allocation | null {
  return allocate(cands, budget, boundedAdmission(due, epochCap), hostCap, hostSlots);
}
