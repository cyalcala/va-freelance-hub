//! MATH-02 — queue conservation, stability and bounded admission.
//!
//! Integer port of `scripts/ci/queue-metrics.ts` (`nextQueueDepth`,
//! `queueStability`) and the bounded-epoch truncation in
//! `scripts/lake/candidate-pool.ts` (`maxDueWorkPerEpoch = 200`).
//! Rates are integer counts per declared interval, so `rho = 1` is decided
//! exactly (UNSTABLE), with no float rounding.

pub const U64_MAX: u64 = 18_446_744_073_709_551_615;
/// `DEFAULT_POOL_CONFIG.maxDueWorkPerEpoch`.
pub const MAX_DUE_WORK_PER_EPOCH: u64 = 200;

/// `Q_next = max(0, Q + arrivals - completions)`; `None` only if `Q + arrivals`
/// would exceed `u64` (the TypeScript version would lose integer precision there).
pub fn next_queue_depth(current: u64, arrivals: u64, completions: u64) -> Option<u64> {
    if arrivals > U64_MAX - current {
        return None;
    }
    let total = current + arrivals;
    if completions >= total {
        Some(0)
    } else {
        Some(total - completions)
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum QueueStability {
    Stable,
    Unstable,
    Unknown,
}

/// Service must be strictly above arrival; `0/0` is UNKNOWN.
pub fn queue_stability(arrival_rate: u64, service_rate: u64) -> QueueStability {
    if arrival_rate == 0 && service_rate == 0 {
        QueueStability::Unknown
    } else if service_rate > arrival_rate {
        QueueStability::Stable
    } else {
        QueueStability::Unstable
    }
}

/// Bounded admission: admit at most `cap` of `due` items this epoch.
pub fn bounded_admission(due: u64, cap: u64) -> u64 {
    if due <= cap {
        due
    } else {
        cap
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn matches_typescript_audit_fixtures() {
        assert_eq!(next_queue_depth(5, 3, 10), Some(0));
        assert_eq!(next_queue_depth(2, 4, 1), Some(5));
        assert_eq!(next_queue_depth(U64_MAX, 1, 0), None);
        assert_eq!(queue_stability(4, 4), QueueStability::Unstable);
        assert_eq!(queue_stability(1, 2), QueueStability::Stable);
        assert_eq!(queue_stability(0, 0), QueueStability::Unknown);
        assert_eq!(bounded_admission(5000, MAX_DUE_WORK_PER_EPOCH), 200);
        assert_eq!(bounded_admission(12, MAX_DUE_WORK_PER_EPOCH), 12);
    }
}
