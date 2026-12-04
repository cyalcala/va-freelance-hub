//! MATH-04 — arrival-aware polling and host backoff, exact integer milliseconds.
//!
//! - [`retry_after_seconds_instant`]: the delay-seconds branch of RFC 9110
//!   `Retry-After` in `packages/scraper/shadow-host-backoff.ts`
//!   (`retryAfterInstant`): `max(received, received + s * 1000)`, rejected when
//!   past `9999-12-31T23:59:59.999Z`.
//! - [`next_eligible_ms`]: host cooldown; a missing/earlier Retry-After falls
//!   back to the 24h default cadence hold.
//! - [`host_hold_ms`]: the AUTHORITATIVE production host hold (MATH-04 policy
//!   decision 2026-12-04, `packages/scraper/shadow-dispatcher.ts`):
//!   `max(limited + max(24h, cadence_min), retry_at)`. A Retry-After may only
//!   extend the hold, never shorten it below the daily cadence floor
//!   (RFC 9110 Retry-After is a minimum wait). It pointwise dominates
//!   [`next_eligible_ms`], so every progress/no-storm property carries over.
//! - [`poll_interval_ms`]: a bounded empty-result stretch that always stays inside
//!   the provider's declared `[cadenceMinMinutes, cadenceMaxMinutes]` envelope, so
//!   empty (healthy) sources are polled less often without ever starving.

use crate::calendar::MAX_ISO_MS;

/// Default host cooldown after a rate limit without a usable Retry-After (24h).
pub const DEFAULT_HOST_COOLDOWN_MS: u64 = 86_400_000;

pub fn retry_after_seconds_instant(received_ms: u64, seconds: u64) -> Option<u64> {
    if received_ms > MAX_ISO_MS {
        return None;
    }
    if seconds > (MAX_ISO_MS - received_ms) / 1000 {
        return None;
    }
    Some(received_ms + seconds * 1000)
}

/// Next eligible probe instant after a rate limit at `limited_ms`. `None` only
/// when `limited_ms` is past the ISO range.
pub fn next_eligible_ms(limited_ms: u64, retry_at_ms: Option<u64>) -> Option<u64> {
    if limited_ms > MAX_ISO_MS {
        return None;
    }
    match retry_at_ms {
        Some(t) => {
            if t > limited_ms {
                Some(t)
            } else {
                Some(limited_ms + DEFAULT_HOST_COOLDOWN_MS)
            }
        }
        None => Some(limited_ms + DEFAULT_HOST_COOLDOWN_MS),
    }
}

/// Authoritative host hold after a rate limit at `limited_ms`:
/// `max(limited + max(DEFAULT_HOST_COOLDOWN_MS, cadence_min_ms), retry_at)`.
/// `None` when `limited_ms` or the floor instant is past the ISO range (the
/// production `toISOString` would throw and no probe is issued).
pub fn host_hold_ms(limited_ms: u64, retry_at_ms: Option<u64>, cadence_min_ms: u64) -> Option<u64> {
    if limited_ms > MAX_ISO_MS {
        return None;
    }
    let hold = if cadence_min_ms > DEFAULT_HOST_COOLDOWN_MS {
        cadence_min_ms
    } else {
        DEFAULT_HOST_COOLDOWN_MS
    };
    if hold > MAX_ISO_MS - limited_ms {
        return None;
    }
    let base = limited_ms + hold;
    match retry_at_ms {
        None => Some(base),
        Some(t) => {
            if t > base {
                Some(t)
            } else {
                Some(base)
            }
        }
    }
}

/// `clamp(min_ms * (1 + consecutive_empty), min_ms, max_ms)`. When the envelope is
/// inverted (`min_ms > max_ms`) the stricter `max_ms` wins.
pub fn poll_interval_ms(min_ms: u64, max_ms: u64, consecutive_empty: u32) -> u64 {
    if min_ms >= max_ms {
        return max_ms;
    }
    let stretched: u128 = (min_ms as u128) * (consecutive_empty as u128 + 1);
    if stretched >= max_ms as u128 {
        max_ms
    } else {
        stretched as u64
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn retry_after_fixtures() {
        assert_eq!(retry_after_seconds_instant(1_000, 0), Some(1_000));
        assert_eq!(retry_after_seconds_instant(1_000, 120), Some(121_000));
        assert_eq!(retry_after_seconds_instant(MAX_ISO_MS, 0), Some(MAX_ISO_MS));
        assert_eq!(retry_after_seconds_instant(MAX_ISO_MS, 1), None);
        assert_eq!(retry_after_seconds_instant(MAX_ISO_MS - 999, 1), None);
        assert_eq!(retry_after_seconds_instant(MAX_ISO_MS - 1000, 1), Some(MAX_ISO_MS));
        assert_eq!(retry_after_seconds_instant(u64::MAX, 0), None);
        assert_eq!(retry_after_seconds_instant(0, u64::MAX), None);
    }

    #[test]
    fn cooldown_and_interval() {
        assert_eq!(next_eligible_ms(10, Some(50)), Some(50));
        assert_eq!(next_eligible_ms(10, Some(5)), Some(10 + DEFAULT_HOST_COOLDOWN_MS));
        assert_eq!(next_eligible_ms(10, None), Some(10 + DEFAULT_HOST_COOLDOWN_MS));
        assert_eq!(poll_interval_ms(600_000, 3_600_000, 0), 600_000);
        assert_eq!(poll_interval_ms(600_000, 3_600_000, 2), 1_800_000);
        assert_eq!(poll_interval_ms(600_000, 3_600_000, 9), 3_600_000);
        assert_eq!(poll_interval_ms(u64::MAX - 1, u64::MAX, u32::MAX), u64::MAX);
        assert_eq!(poll_interval_ms(5, 3, 0), 3);
    }

    #[test]
    fn authoritative_host_hold() {
        let d = DEFAULT_HOST_COOLDOWN_MS;
        // A short Retry-After never shortens the daily floor (proved rule would give 50).
        assert_eq!(host_hold_ms(10, Some(50), 0), Some(10 + d));
        assert_eq!(host_hold_ms(10, Some(10 + d + 1), 0), Some(10 + d + 1));
        assert_eq!(host_hold_ms(10, None, 0), Some(10 + d));
        assert_eq!(host_hold_ms(10, None, 2 * d), Some(10 + 2 * d));
        assert_eq!(host_hold_ms(10, Some(10 + d + 5), 2 * d), Some(10 + 2 * d));
        assert_eq!(host_hold_ms(MAX_ISO_MS - d, None, 0), Some(MAX_ISO_MS));
        assert_eq!(host_hold_ms(MAX_ISO_MS - d + 1, None, 0), None);
        assert_eq!(host_hold_ms(0, None, u64::MAX), None);
        assert_eq!(host_hold_ms(u64::MAX, None, 0), None);
        for (l, r) in [(10u64, Some(50u64)), (10, Some(5)), (10, None), (10, Some(10 + d + 7))] {
            assert!(host_hold_ms(l, r, 0).unwrap() >= next_eligible_ms(l, r).unwrap());
        }
    }
}
