//! MATH-01 — deterministic allocation baseline (the explicit baseline the plan
//! requires before any adaptive/bandit candidate).
//!
//! - [`ticks_to_sweep`]: bounded epochs in `scripts/lake/candidate-pool.ts`
//!   (a 300-entry population at 25 per tick needs exactly 12 ticks; 5000 at
//!   `rebuildBatchSize = 250` needs 20). Proves no entry is starved.
//! - [`round_robin_share`]: an exact integer split of one fetch budget across
//!   `n` permitted sources; shares differ by at most one unit and sum to the
//!   budget (no unit lost or invented).

/// `DEFAULT_POOL_CONFIG.rebuildBatchSize`.
pub const REBUILD_BATCH_SIZE: u64 = 250;
/// `DEFAULT_POOL_CONFIG.maxPopulation`.
pub const MAX_POPULATION: u64 = 5000;

/// `ceil(population / per_tick)`; `None` when `per_tick == 0`.
pub fn ticks_to_sweep(population: u64, per_tick: u64) -> Option<u64> {
    if per_tick == 0 {
        return None;
    }
    let q = population / per_tick;
    if population % per_tick == 0 {
        Some(q)
    } else {
        Some(q + 1)
    }
}

/// Share of `budget` for source `index` of `n`: `budget / n`, plus one for the
/// first `budget % n` sources. `None` when `n == 0` or `index >= n`.
pub fn round_robin_share(budget: u64, n: u64, index: u64) -> Option<u64> {
    if n == 0 || index >= n {
        return None;
    }
    let base = budget / n;
    if index < budget % n {
        Some(base + 1)
    } else {
        Some(base)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sweep_fixtures() {
        assert_eq!(ticks_to_sweep(300, 25), Some(12));
        assert_eq!(ticks_to_sweep(MAX_POPULATION, REBUILD_BATCH_SIZE), Some(20));
        assert_eq!(ticks_to_sweep(301, 25), Some(13));
        assert_eq!(ticks_to_sweep(0, 25), Some(0));
        assert_eq!(ticks_to_sweep(10, 0), None);
        assert_eq!(ticks_to_sweep(u64::MAX, 1), Some(u64::MAX));
    }

    #[test]
    fn shares_sum_to_budget_and_differ_by_at_most_one() {
        for budget in 0..60u64 {
            for n in 1..9u64 {
                let shares: Vec<u64> = (0..n).map(|i| round_robin_share(budget, n, i).unwrap()).collect();
                assert_eq!(shares.iter().sum::<u64>(), budget);
                let max = *shares.iter().max().unwrap();
                let min = *shares.iter().min().unwrap();
                assert!(max - min <= 1);
            }
        }
        assert_eq!(round_robin_share(10, 0, 0), None);
        assert_eq!(round_robin_share(10, 3, 3), None);
    }
}
