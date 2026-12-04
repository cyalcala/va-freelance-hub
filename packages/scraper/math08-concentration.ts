/**
 * MATH-08 — exact net-new concentration ceilings.
 *
 * Proved reference: crates/vfh-math-core/src/concentration.rs
 * (SOURCE_SHARE_MAX = 1/4, FAMILY_SHARE_MAX = 2/5,
 * MIN_INVENTORY_FOR_CONCENTRATION = 100). Every product/division uses BigInt so
 * the integer truncation matches the Rust u128 implementation exactly.
 */

export const MATH08_SOURCE_SHARE_MAX_NUM = 1;
export const MATH08_SOURCE_SHARE_MAX_DEN = 4;
export const MATH08_FAMILY_SHARE_MAX_NUM = 2;
export const MATH08_FAMILY_SHARE_MAX_DEN = 5;
export const MATH08_MIN_INVENTORY_FOR_CONCENTRATION = 100;

export type Math08ConcentrationMode = "off" | "shadow" | "enforce";

/** Exact `count / total > num / den`. */
export function shareExceeds(count: number, total: number, num: number, den: number): boolean {
  return BigInt(count) * BigInt(den) > BigInt(num) * BigInt(total);
}

/** Status of the top share. Empty book stays UNKNOWN; equality is OK. */
export function concentrationStatus(
  top: number,
  total: number,
  num: number,
  den: number,
): "UNKNOWN" | "OK" | "BREACH" {
  if (total === 0) return "UNKNOWN";
  return shareExceeds(top, total, num, den) ? "BREACH" : "OK";
}

/**
 * Exact headroom: the largest `k <= ready` such that publishing `k` more items
 * keeps `(current + k) / (total + k) <= num / den`. A ceiling outside `(0, 1)`
 * imposes no bound (returns `ready`), as in the proved reference.
 */
export function shareRoom(
  current: number,
  total: number,
  num: number,
  den: number,
  ready: number,
): number {
  if (num === 0 || num >= den) return ready;
  const cap = BigInt(num) * BigInt(total);
  const used = BigInt(current) * BigInt(den);
  if (used >= cap) return 0;
  const room = (cap - used) / BigInt(den - num);
  return room >= BigInt(ready) ? ready : Number(room);
}

/**
 * Publish allowance for one source given current source / family counts on an
 * active board of `total` items. Enforces both ceilings separately.
 */
export function concentrationAllowance(
  sourceNow: number,
  familyNow: number,
  total: number,
  ready: number,
): { allowed: number; status: "UNKNOWN" | "ALLOWED" | "BLOCKED" } {
  if (total < MATH08_MIN_INVENTORY_FOR_CONCENTRATION) {
    return { allowed: ready, status: "UNKNOWN" };
  }
  const bySource = shareRoom(
    sourceNow,
    total,
    MATH08_SOURCE_SHARE_MAX_NUM,
    MATH08_SOURCE_SHARE_MAX_DEN,
    ready,
  );
  const byFamily = shareRoom(
    familyNow,
    total,
    MATH08_FAMILY_SHARE_MAX_NUM,
    MATH08_FAMILY_SHARE_MAX_DEN,
    bySource,
  );
  if (byFamily === 0) return { allowed: 0, status: "BLOCKED" };
  return { allowed: byFamily, status: "ALLOWED" };
}

export function parseMath08ConcentrationMode(raw: unknown): Math08ConcentrationMode {
  if (typeof raw !== "string") return "off";
  const normalized = raw.trim().toLowerCase();
  if (normalized === "shadow") return "shadow";
  if (normalized === "enforce") return "enforce";
  return "off";
}
