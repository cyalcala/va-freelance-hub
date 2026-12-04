// MATH-05 exact Wilson publish floor.
//
// Proved reference: crates/vfh-math-core/src/qualification.rs
// (`wilson_lower_at_least`, `math_cleared` and the floor constants). This is a
// pure BigInt port: no I/O, no imports from apps/web.

/** `PUBLISH_PH_RATE_FLOOR = 0.2 = 1/5`. */
export const PUBLISH_FLOOR_NUM = 1;
export const PUBLISH_FLOOR_DEN = 5;
/** `WILSON_Z = 1.96`, so `z^2 = 3.8416 = 2401/625`. */
export const WILSON_Z_SQ_NUM = 2401;
export const WILSON_Z_SQ_DEN = 625;

export type Math05WilsonMode = "off" | "shadow" | "exact";

/**
 * Exact `wilsonLower(s, n, z) >= a / b` with `z^2 = c / d`, mirroring the Rust
 * `wilson_lower_at_least`. Returns `false` on the TypeScript `null` cases
 * (`n == 0`, `s > n`) and on an invalid floor (`b == 0`, `a >= b`) or `d == 0`.
 */
export function wilsonLowerAtLeast(
  s: number,
  n: number,
  a: number,
  b: number,
  c: number,
  d: number,
): boolean {
  if (n === 0 || s > n || b === 0 || a >= b || d === 0) {
    return false;
  }
  const S = BigInt(s);
  const N = BigInt(n);
  const A = BigInt(a);
  const B = BigInt(b);
  const C = BigInt(c);
  const D = BigInt(d);

  const sb = S * B;
  const na = N * A;
  if (sb < na) {
    return false;
  }
  const diff = sb - na;
  const lhs = D * diff * diff;
  const rhs = C * N * A * (B - A);
  return lhs >= rhs;
}

/**
 * Math clearance: the exact Wilson lower bound of
 * `min(qualified, total) / total` clears the 20% publish floor.
 */
export function mathClearedExact(qualified: number, total: number): boolean {
  const s = qualified <= total ? qualified : total;
  return wilsonLowerAtLeast(s, total, PUBLISH_FLOOR_NUM, PUBLISH_FLOOR_DEN, WILSON_Z_SQ_NUM, WILSON_Z_SQ_DEN);
}

/** Only the exact trimmed lower-case tokens enable a non-off mode. */
export function parseMath05WilsonMode(raw: unknown): Math05WilsonMode {
  const value = String(raw).trim().toLowerCase();
  if (value === "exact") return "exact";
  if (value === "shadow") return "shadow";
  return "off";
}
