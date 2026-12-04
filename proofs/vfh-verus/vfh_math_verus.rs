//! Verus proofs for the loop and arithmetic kernels of `crates/vfh-math-core`.
//!
//! Each `exec` function below is a line-for-line mirror of the Rust kernel named in
//! its doc comment (same branches, same integer widths). Verus checks every
//! arithmetic operation for overflow/underflow and proves the `ensures` clauses.
//! Run: `verus proofs/vfh-verus/vfh_math_verus.rs` (must exit 0).
use vstd::prelude::*;

verus! {

// ---------- MATH-03: coverage::marginal_coverage ----------

/// Strictly increasing slice (canonical ids).
pub open spec fn sorted(s: Seq<u64>) -> bool {
    forall|a: int, b: int| 0 <= a < b < s.len() ==> s[a] < s[b]
}

/// Number of `cand[0..j]` entries absent from `cov`.
pub open spec fn fresh_count(cov: Seq<u64>, cand: Seq<u64>, j: int) -> nat
    decreases j,
{
    if j <= 0 {
        0
    } else {
        fresh_count(cov, cand, j - 1) + if cov.contains(cand[j - 1]) { 0nat } else { 1nat }
    }
}

proof fn fresh_count_le(cov: Seq<u64>, cand: Seq<u64>, j: int)
    requires 0 <= j,
    ensures fresh_count(cov, cand, j) <= j,
    decreases j,
{
    if j > 0 {
        fresh_count_le(cov, cand, j - 1);
    }
}

/// Mirror of `coverage::marginal_coverage`: exact count of new ids, never more
/// than `candidate.len()`, loop terminates.
pub fn marginal_coverage(covered: &[u64], candidate: &[u64]) -> (fresh: usize)
    requires
        sorted(covered@),
        sorted(candidate@),
    ensures
        fresh <= candidate.len(),
        fresh == fresh_count(covered@, candidate@, candidate@.len() as int),
{
    let mut i: usize = 0;
    let mut j: usize = 0;
    let mut fresh: usize = 0;
    while j < candidate.len()
        invariant
            sorted(covered@),
            sorted(candidate@),
            i <= covered.len(),
            j <= candidate.len(),
            fresh == fresh_count(covered@, candidate@, j as int),
            fresh <= j,
            // every consumed covered id is below every remaining candidate
            forall|x: int, y: int| 0 <= x < i && j <= y < candidate.len() ==> #[trigger] covered@[x] < #[trigger] candidate@[y],
        decreases (covered.len() - i) + (candidate.len() - j),
    {
        if i < covered.len() && covered[i] < candidate[j] {
            i += 1;
        } else if i < covered.len() && covered[i] == candidate[j] {
            proof { assert(covered@.contains(candidate@[j as int])) by { assert(covered@[i as int] == candidate@[j as int]); } }
            i += 1;
            j += 1;
        } else {
            proof {
                assert(!covered@.contains(candidate@[j as int])) by {
                    if covered@.contains(candidate@[j as int]) {
                        let a = choose|a: int| 0 <= a < covered@.len() && covered@[a] == candidate@[j as int];
                        if a < i {
                        } else {
                            if i < covered.len() {
                                assert(covered@[i as int] <= covered@[a]);
                            }
                        }
                    }
                }
            }
            fresh += 1;
            j += 1;
        }
    }
    fresh
}

// ---------- MATH-01: allocation::round_robin_share ----------

/// The `budget % n` sources that get `base + 1` and the rest that get `base`
/// add back to exactly `budget`.
proof fn round_robin_conserves(budget: int, n: int)
    requires n > 0, budget >= 0,
    ensures (budget % n) * (budget / n + 1) + (n - budget % n) * (budget / n) == budget,
{
    vstd::arithmetic::div_mod::lemma_fundamental_div_mod(budget, n);
    assert((budget % n) * (budget / n + 1) + (n - budget % n) * (budget / n)
        == n * (budget / n) + budget % n) by (nonlinear_arith);
}

pub fn round_robin_share(budget: u64, n: u64, index: u64) -> (r: Option<u64>)
    ensures
        (n == 0 || index >= n) <==> r.is_none(),
        r.is_some() ==> r.unwrap() == budget / n + if index < budget % n { 1u64 } else { 0u64 },
{
    if n == 0 || index >= n {
        return None;
    }
    let base = budget / n;
    proof {
        if index < budget % n {
            // base + 1 <= budget when budget % n > 0 implies budget >= 1 and n >= 2 or base < budget
            vstd::arithmetic::div_mod::lemma_fundamental_div_mod(budget as int, n as int);
            assert(base as int * n as int + (budget % n) as int == budget as int);
            assert(base < budget) by (nonlinear_arith)
                requires base as int * n as int + (budget % n) as int == budget as int, (budget % n) > 0, n >= 1;
        }
    }
    if index < budget % n {
        Some(base + 1)
    } else {
        Some(base)
    }
}

// ---------- MATH-02: queue::next_queue_depth ----------

pub fn next_queue_depth(current: u64, arrivals: u64, completions: u64) -> (r: Option<u64>)
    ensures
        r.is_none() <==> current + arrivals > u64::MAX,
        r.is_some() ==> r.unwrap() == if completions >= current + arrivals { 0int } else { current + arrivals - completions },
{
    if arrivals > u64::MAX - current {
        return None;
    }
    let total = current + arrivals;
    if completions >= total {
        Some(0)
    } else {
        Some(total - completions)
    }
}

// ---------- MATH-04: polling::poll_interval_ms ----------

pub fn poll_interval_ms(min_ms: u64, max_ms: u64, consecutive_empty: u32) -> (p: u64)
    ensures
        p <= max_ms,
        min_ms < max_ms ==> min_ms <= p,
        min_ms < max_ms ==> (p == max_ms || p == min_ms * (consecutive_empty + 1)),
{
    if min_ms >= max_ms {
        return max_ms;
    }
    proof {
        assert((min_ms as u128) * (consecutive_empty as u128 + 1) <= u64::MAX as u128 * (u32::MAX as u128 + 1)) by (nonlinear_arith)
            requires min_ms <= u64::MAX, consecutive_empty <= u32::MAX;
        assert(min_ms as u128 <= (min_ms as u128) * (consecutive_empty as u128 + 1)) by (nonlinear_arith);
    }
    let stretched: u128 = (min_ms as u128) * (consecutive_empty as u128 + 1);
    if stretched >= max_ms as u128 {
        max_ms
    } else {
        stretched as u64
    }
}

// ---------- MATH-07: calendar::days_in_month ----------

pub open spec fn leap(y: int) -> bool {
    (y % 4 == 0 && y % 100 != 0) || y % 400 == 0
}

pub fn days_in_month(year: u32, month: u32) -> (d: u32)
    ensures
        28 <= d <= 31,
        month == 2 ==> (d == 29 <==> leap(year as int)),
        (month == 4 || month == 6 || month == 9 || month == 11) ==> d == 30,
{
    if month == 2 {
        if (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 {
            29
        } else {
            28
        }
    } else if month == 4 || month == 6 || month == 9 || month == 11 {
        30
    } else {
        31
    }
}

// ---------- MATH-08: concentration::share_room ----------

/// Mirror of `concentration::share_room`: the largest `k <= ready` with
/// `(current + k) * den <= num * (total + k)`.
pub fn share_room(current: u64, total: u64, num: u64, den: u64, ready: u64) -> (k: u64)
    ensures
        k <= ready,
        (0 < num < den && current * den <= num * total) ==> (current + k) * den <= num * (total + k),
        (0 < num < den && current * den <= num * total && k < ready) ==> (current + k + 1) * den > num * (total + k + 1),
        (0 < num < den && current * den > num * total) ==> k == 0,
{
    if num == 0 || num >= den {
        return ready;
    }
    proof {
        assert((num as u128) * (total as u128) <= (u64::MAX as u128) * (u64::MAX as u128)) by (nonlinear_arith)
            requires num <= u64::MAX, total <= u64::MAX;
        assert((current as u128) * (den as u128) <= (u64::MAX as u128) * (u64::MAX as u128)) by (nonlinear_arith)
            requires current <= u64::MAX, den <= u64::MAX;
    }
    let cap: u128 = (num as u128) * (total as u128);
    let used: u128 = (current as u128) * (den as u128);
    if used >= cap {
        proof {
            if current * den <= num * total {
                assert(used == cap);
                let ci = current as int;
                let ti = total as int;
                let ni = num as int;
                let di = den as int;
                assert((ci + 1) * di > ni * (ti + 1)) by (nonlinear_arith)
                    requires ci * di == ni * ti, ni < di;
            }
        }
        return 0;
    }
    let g: u128 = (den - num) as u128;
    let room: u128 = (cap - used) / g;
    proof {
        let r = room as int;
        let gi = g as int;
        let x = (cap - used) as int;
        vstd::arithmetic::div_mod::lemma_fundamental_div_mod(x, gi);
        vstd::arithmetic::div_mod::lemma_mod_bound(x, gi);
        assert(r * gi <= x) by (nonlinear_arith) requires r == x / gi, gi > 0, x == gi * (x / gi) + x % gi, x % gi >= 0;
        assert((r + 1) * gi > x) by (nonlinear_arith) requires r == x / gi, gi > 0, x == gi * (x / gi) + x % gi, x % gi < gi;
        let ci = current as int;
        let ti = total as int;
        let ni = num as int;
        let di = den as int;
        if r >= ready {
            let k = ready as int;
            assert(k * gi <= x) by (nonlinear_arith) requires k <= r, gi > 0, r * gi <= x;
            assert((ci + k) * di <= ni * (ti + k)) by (nonlinear_arith)
                requires k * gi <= x, gi == di - ni, x == ni * ti - ci * di;
        } else {
            assert((ci + r) * di <= ni * (ti + r)) by (nonlinear_arith)
                requires r * gi <= x, gi == di - ni, x == ni * ti - ci * di;
            assert((ci + r + 1) * di > ni * (ti + r + 1)) by (nonlinear_arith)
                requires (r + 1) * gi > x, gi == di - ni, x == ni * ti - ci * di;
        }
    }
    if room >= ready as u128 {
        ready
    } else {
        room as u64
    }
}

// ---------- MATH-05: qualification::wilson_lower_at_least (overflow freedom) ----------

pub fn wilson_lower_at_least(s: u32, n: u32, a: u16, b: u16, c: u16, d: u16) -> (r: bool)
    ensures
        r <==> (n != 0 && s <= n && b != 0 && a < b && d != 0 && n * a <= s * b
            && c * n * a * (b - a) <= d * ((s * b - n * a) * (s * b - n * a))),
{
    if n == 0 || s > n || b == 0 || a >= b || d == 0 {
        return false;
    }
    proof {
        assert((s as u128) * (b as u128) < 0x1_0000_0000_0000u128) by (nonlinear_arith)
            requires s < 0x1_0000_0000u128, b < 0x1_0000u128;
        assert((n as u128) * (a as u128) < 0x1_0000_0000_0000u128) by (nonlinear_arith)
            requires n < 0x1_0000_0000u128, a < 0x1_0000u128;
    }
    let sb: u128 = (s as u128) * (b as u128);
    let na: u128 = (n as u128) * (a as u128);
    if sb < na {
        return false;
    }
    let diff: u128 = sb - na;
    proof {
        assert(diff * diff < 0x1_0000_0000_0000_0000_0000_0000u128) by (nonlinear_arith)
            requires diff < 0x1_0000_0000_0000u128;
        assert((d as u128) * (diff * diff) < 0x1_0000_0000_0000_0000_0000_0000_0000u128) by (nonlinear_arith)
            requires d < 0x1_0000u128, diff * diff < 0x1_0000_0000_0000_0000_0000_0000u128;
        assert((c as u128) * (n as u128) < 0x1_0000_0000_0000u128) by (nonlinear_arith)
            requires c < 0x1_0000u128, n < 0x1_0000_0000u128;
        assert((c as u128) * (n as u128) * (a as u128) < 0x1_0000_0000_0000_0000u128) by (nonlinear_arith)
            requires (c as u128) * (n as u128) < 0x1_0000_0000_0000u128, a < 0x1_0000u128;
        let cna = (c as u128) * (n as u128) * (a as u128);
        let ba = (b - a) as u128;
        assert(cna * ba < 0x1_0000_0000_0000_0000_0000u128) by (nonlinear_arith)
            requires cna < 0x1_0000_0000_0000_0000u128, ba < 0x1_0000u128;
    }
    let lhs: u128 = (d as u128) * (diff * diff);
    let rhs: u128 = (c as u128) * (n as u128) * (a as u128) * ((b - a) as u128);
    lhs >= rhs
}

fn main() {}

} // verus!
