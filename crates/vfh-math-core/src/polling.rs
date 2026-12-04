//! MATH-04 — arrival-aware polling and host backoff, exact integer milliseconds.
//!
//! - [`retry_after_seconds_instant`]: the delay-seconds branch of RFC 9110
//!   `Retry-After` in `packages/scraper/shadow-host-backoff.ts`
//!   (`retryAfterInstant`): `max(received, received + s * 1000)`, rejected when
//!   past `9999-12-31T23:59:59.999Z`.
//! - [`next_eligible_ms`]: host cooldown; a missing/earlier Retry-After falls
//!   back to the 24h default cadence hold.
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
}
