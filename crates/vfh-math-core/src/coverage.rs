//! MATH-03 — exact marginal portfolio coverage.
//!
//! The plan requires *exact* marginal coverage on bounded cohorts before any
//! approximate (Bloom/HLL) or ratio-greedy method, and warns that ratio-greedy
//! under arbitrary costs has no automatic `1 - 1/e` guarantee. This module
//! provides only the exact pieces:
//! - [`marginal_coverage`]: number of a candidate's canonical job ids that the
//!   current portfolio does not already cover (two sorted, strictly increasing
//!   id slices; linear merge, no hashing, no false positives or negatives).
//! - [`prefers_by_marginal_per_cost`]: exact `gain_a / cost_a > gain_b / cost_b`
//!   by cross-multiplication (no float drift).

/// Count ids in `candidate` absent from `covered`. Both slices must be sorted
/// strictly increasing (canonical ids); the result is `<= candidate.len()`.
pub fn marginal_coverage(covered: &[u64], candidate: &[u64]) -> usize {
    let mut i: usize = 0;
    let mut j: usize = 0;
    let mut fresh: usize = 0;
    while j < candidate.len() {
        if i < covered.len() && covered[i] < candidate[j] {
            i += 1;
        } else if i < covered.len() && covered[i] == candidate[j] {
            i += 1;
            j += 1;
        } else {
            fresh += 1;
            j += 1;
        }
    }
    fresh
}

/// Exact `gain_a / cost_a > gain_b / cost_b` for positive costs, computed as
/// `gain_a * cost_b > gain_b * cost_a` in `u128` (cannot overflow).
pub fn prefers_by_marginal_per_cost(gain_a: u64, cost_a: u64, gain_b: u64, cost_b: u64) -> bool {
    (gain_a as u128) * (cost_b as u128) > (gain_b as u128) * (cost_a as u128)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn brute(covered: &[u64], candidate: &[u64]) -> usize {
        candidate.iter().filter(|c| !covered.contains(c)).count()
    }

    #[test]
    fn exact_marginal_coverage_matches_brute_force() {
        let sets: [&[u64]; 7] = [&[], &[1], &[1, 2, 3], &[2, 4, 6, 8], &[0, 5, 9], &[3, 4, 5, 6, 7], &[u64::MAX]];
        for a in sets.iter() {
            for b in sets.iter() {
                assert_eq!(marginal_coverage(a, b), brute(a, b));
            }
        }
    }

    #[test]
    fn ratio_preference_is_exact() {
        // 1/3 vs 333333/1000000: floats agree at f32 but the exact answer is 1/3 > 0.333333
        assert!(prefers_by_marginal_per_cost(1, 3, 333_333, 1_000_000));
        assert!(!prefers_by_marginal_per_cost(2, 4, 1, 2));
        assert!(!prefers_by_marginal_per_cost(1, 2, 2, 4));
        assert!(prefers_by_marginal_per_cost(u64::MAX, 1, u64::MAX - 1, 1));
    }
}
