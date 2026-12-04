//! MATH-12 — source health: stage-aware attempt classification and the
//! secondary-clock failover rule.
//!
//! - [`classify_attempt`]: the diagnostic outcomes used by the shadow probes
//!   (`HEALTHY_WITH_RESULTS`, `HEALTHY_EMPTY`, rate limited, fetch/parse failure).
//!   A healthy empty result is never a failure (the plan: "without treating
//!   normal emptiness ... as source failure").
//! - [`decide_failover`]: exact integer port of `decideFailoverTakeover` in
//!   `packages/scraper/failover-clock.ts` (missing or future heartbeat is
//!   UNKNOWN, `elapsed >= stale` is TAKEOVER, else STANDBY).

/// `DEFAULT_STALE_AFTER_MINUTES = 30` in milliseconds.
pub const DEFAULT_STALE_AFTER_MS: u64 = 30 * 60_000;

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum AttemptOutcome {
    HealthyWithResults,
    HealthyEmpty,
    RateLimited,
    FetchFailed,
    ParseFailed,
}

pub fn classify_attempt(http_status: u16, parse_ok: bool, items: u32) -> AttemptOutcome {
    if http_status == 429 {
        AttemptOutcome::RateLimited
    } else if http_status < 200 || http_status >= 300 {
        AttemptOutcome::FetchFailed
    } else if !parse_ok {
        AttemptOutcome::ParseFailed
    } else if items == 0 {
        AttemptOutcome::HealthyEmpty
    } else {
        AttemptOutcome::HealthyWithResults
    }
}

/// Failures are fetch and parse failures only. Rate limiting is scheduling
/// state (host backoff), and empty is healthy.
pub fn is_failure(o: AttemptOutcome) -> bool {
    matches!(o, AttemptOutcome::FetchFailed | AttemptOutcome::ParseFailed)
}

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum FailoverAction {
    Unknown,
    Takeover,
    Standby,
}

pub fn decide_failover(now_ms: u64, last_attempt_ms: Option<u64>, stale_after_ms: u64) -> FailoverAction {
    match last_attempt_ms {
        None => FailoverAction::Unknown,
        Some(t) => {
            if t > now_ms {
                FailoverAction::Unknown
            } else if now_ms - t >= stale_after_ms {
                FailoverAction::Takeover
            } else {
                FailoverAction::Standby
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn attempt_classes() {
        assert_eq!(classify_attempt(200, true, 0), AttemptOutcome::HealthyEmpty);
        assert!(!is_failure(classify_attempt(200, true, 0)));
        assert_eq!(classify_attempt(200, true, 3), AttemptOutcome::HealthyWithResults);
        assert_eq!(classify_attempt(429, true, 3), AttemptOutcome::RateLimited);
        assert!(!is_failure(AttemptOutcome::RateLimited));
        assert_eq!(classify_attempt(503, true, 3), AttemptOutcome::FetchFailed);
        assert_eq!(classify_attempt(204, false, 0), AttemptOutcome::ParseFailed);
    }

    #[test]
    fn failover_matches_typescript() {
        let now = 10_000_000u64;
        assert_eq!(decide_failover(now, None, DEFAULT_STALE_AFTER_MS), FailoverAction::Unknown);
        assert_eq!(decide_failover(now, Some(now + 1), DEFAULT_STALE_AFTER_MS), FailoverAction::Unknown);
        assert_eq!(decide_failover(now, Some(now - DEFAULT_STALE_AFTER_MS), DEFAULT_STALE_AFTER_MS), FailoverAction::Takeover);
        assert_eq!(decide_failover(now, Some(now - DEFAULT_STALE_AFTER_MS + 1), DEFAULT_STALE_AFTER_MS), FailoverAction::Standby);
    }
}
