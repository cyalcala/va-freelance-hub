//! MATH-07 — freshness window and bounded retention, exact integer milliseconds.
//!
//! Mirrors `packages/scraper/greenhouse-item-evidence.ts` / `publication-freshness.ts`
//! (`MAX_POSTING_AGE_MS = 30 days`; FUTURE / STALE / WITHIN_WINDOW) and the
//! `source_fetch_events` retention in `apps/web/src/pages/api/cron/prune.ts`
//! (`EVENT_RETENTION_DAYS = 14`). Clocks enter as explicit `u64` milliseconds.

use crate::calendar::MS_PER_DAY;

/// `ACCEPTED_PARAMETERS freshness.max_days_since_post` (30 days).
pub const MAX_POSTING_AGE_MS: u64 = 30 * MS_PER_DAY;
/// `prune.ts` `EVENT_RETENTION_DAYS`.
pub const EVENT_RETENTION_DAYS: u32 = 14;

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum Freshness {
    Future,
    WithinWindow,
    Stale,
}

/// Age classification at observation instant `observed_ms`.
pub fn classify_posting_age(posted_ms: u64, observed_ms: u64, max_age_ms: u64) -> Freshness {
    if posted_ms > observed_ms {
        Freshness::Future
    } else if observed_ms - posted_ms > max_age_ms {
        Freshness::Stale
    } else {
        Freshness::WithinWindow
    }
}

/// Retention cutoff: `now - days * MS_PER_DAY`, clamped at 0 (no underflow).
pub fn retention_cutoff_ms(now_ms: u64, retention_days: u32) -> u64 {
    let span = retention_days as u64 * MS_PER_DAY;
    if span > now_ms {
        0
    } else {
        now_ms - span
    }
}

/// An event is prunable iff strictly older than the cutoff (`created_at < cutoff`).
pub fn is_prunable(event_ms: u64, now_ms: u64, retention_days: u32) -> bool {
    event_ms < retention_cutoff_ms(now_ms, retention_days)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn window_matches_typescript_boundaries() {
        let now = 1_790_812_800_000u64;
        assert_eq!(classify_posting_age(now + 1, now, MAX_POSTING_AGE_MS), Freshness::Future);
        assert_eq!(classify_posting_age(now, now, MAX_POSTING_AGE_MS), Freshness::WithinWindow);
        assert_eq!(classify_posting_age(now - MAX_POSTING_AGE_MS, now, MAX_POSTING_AGE_MS), Freshness::WithinWindow);
        assert_eq!(classify_posting_age(now - MAX_POSTING_AGE_MS - 1, now, MAX_POSTING_AGE_MS), Freshness::Stale);
    }

    #[test]
    fn retention_is_exact_and_saturating() {
        let now = 1_790_812_800_000u64;
        let cut = retention_cutoff_ms(now, EVENT_RETENTION_DAYS);
        assert_eq!(cut, now - 14 * MS_PER_DAY);
        assert!(is_prunable(cut - 1, now, 14));
        assert!(!is_prunable(cut, now, 14));
        assert_eq!(retention_cutoff_ms(5, 14), 0);
        assert!(!is_prunable(0, 5, 14));
        assert_eq!(retention_cutoff_ms(u64::MAX, u32::MAX), u64::MAX - u32::MAX as u64 * MS_PER_DAY);
    }
}
