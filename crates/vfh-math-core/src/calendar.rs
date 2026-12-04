//! MATH-07 (support) / MATH-00 clock — exact proleptic-Gregorian calendar validity.
//!
//! Mirrors the wall-calendar check in `packages/scraper/admission-evidence.ts`
//! (`isAdmissionInstant`) and `packages/scraper/source-posting-date.ts`
//! (`normalizeSourcePostingDate`): a source date such as `2026-09-31` must be
//! rejected, never silently repaired to `2026-10-01` the way `Date` does.
//! Integer-only; no `Date`, no floats. Years are limited to the four-digit ISO
//! range `0..=9999` used by the TypeScript storage canonicalization.

/// Milliseconds per civil day (no leap seconds, as in ECMAScript time values).
pub const MS_PER_DAY: u64 = 86_400_000;
/// Largest four-digit ISO year accepted by the TypeScript canonicalizer.
pub const MAX_ISO_YEAR: u32 = 9999;
/// `Date.parse("9999-12-31T23:59:59.999Z")`, the upper bound used by
/// `retryAfterInstant` in `shadow-host-backoff.ts`.
pub const MAX_ISO_MS: u64 = 253_402_300_799_999;
/// Day number of 1970-01-01 in [`days_from_civil`]'s numbering.
pub const UNIX_EPOCH_DAY: u64 = 865_565;

pub fn is_leap_year(year: u32) -> bool {
    (year % 4 == 0 && year % 100 != 0) || year % 400 == 0
}

/// Number of days in `month` (1..=12) of `year`. Months outside 1..=12 return 31
/// so the function is total; [`is_valid_civil_date`] rejects them first.
pub fn days_in_month(year: u32, month: u32) -> u32 {
    if month == 2 {
        if is_leap_year(year) {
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

/// Exact civil-date validity: rejects month 0/13, day 0, `09-31`, and `02-29`
/// in common years.
pub fn is_valid_civil_date(year: u32, month: u32, day: u32) -> bool {
    year <= MAX_ISO_YEAR && month >= 1 && month <= 12 && day >= 1 && day <= days_in_month(year, month)
}

/// Exact wall-clock validity (no leap second `:60`, matching `toISOString`).
pub fn is_valid_wall_time(hour: u32, minute: u32, second: u32, millis: u32) -> bool {
    hour <= 23 && minute <= 59 && second <= 59 && millis <= 999
}

/// Day number of a civil date (Hinnant's algorithm, shifted by 400 years so all
/// intermediate values are non-negative). Consecutive valid dates map to
/// consecutive integers. Caller must pass `year <= 9999`, `1 <= month <= 12`,
/// `1 <= day <= 31`; out-of-range input returns `None`.
pub fn days_from_civil(year: u32, month: u32, day: u32) -> Option<u64> {
    if year > MAX_ISO_YEAR || month < 1 || month > 12 || day < 1 || day > 31 {
        return None;
    }
    let y: u64 = if month <= 2 { year as u64 + 399 } else { year as u64 + 400 };
    let era = y / 400;
    let yoe = y - era * 400;
    let mp: u64 = if month > 2 { month as u64 - 3 } else { month as u64 + 9 };
    let doy = (153 * mp + 2) / 5 + day as u64 - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    Some(era * 146_097 + doe)
}

/// Exact Unix-epoch milliseconds of a validated UTC wall instant, or `None` when
/// the calendar or wall clock is invalid or the instant precedes 1970.
pub fn civil_to_epoch_ms(
    year: u32,
    month: u32,
    day: u32,
    hour: u32,
    minute: u32,
    second: u32,
    millis: u32,
) -> Option<u64> {
    if !is_valid_civil_date(year, month, day) || !is_valid_wall_time(hour, minute, second, millis) {
        return None;
    }
    match days_from_civil(year, month, day) {
        None => None,
        Some(days) => {
            if days < UNIX_EPOCH_DAY {
                None
            } else {
                let day_ms = (days - UNIX_EPOCH_DAY) * MS_PER_DAY;
                let wall_ms = hour as u64 * 3_600_000 + minute as u64 * 60_000 + second as u64 * 1_000 + millis as u64;
                Some(day_ms + wall_ms)
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rejects_silent_rollovers() {
        assert!(!is_valid_civil_date(2026, 9, 31)); // Date would roll to Oct 1
        assert!(!is_valid_civil_date(2026, 2, 29));
        assert!(is_valid_civil_date(2024, 2, 29));
        assert!(!is_valid_civil_date(1900, 2, 29));
        assert!(is_valid_civil_date(2000, 2, 29));
        assert!(!is_valid_civil_date(2026, 13, 1));
        assert!(!is_valid_civil_date(2026, 0, 1));
        assert!(!is_valid_civil_date(2026, 1, 0));
        assert!(!is_valid_civil_date(10000, 1, 1));
        assert_eq!(civil_to_epoch_ms(2026, 9, 31, 0, 0, 0, 0), None);
        assert!(!is_valid_wall_time(24, 0, 0, 0));
        assert!(!is_valid_wall_time(23, 59, 60, 0));
    }

    #[test]
    fn epoch_fixtures_match_ecmascript() {
        assert_eq!(days_from_civil(1970, 1, 1), Some(UNIX_EPOCH_DAY));
        assert_eq!(civil_to_epoch_ms(1970, 1, 1, 0, 0, 0, 0), Some(0));
        // Date.parse("2026-10-01T00:00:00.000Z")
        assert_eq!(civil_to_epoch_ms(2026, 10, 1, 0, 0, 0, 0), Some(1_790_812_800_000));
        // Date.parse("2024-02-29T12:34:56.789Z")
        assert_eq!(civil_to_epoch_ms(2024, 2, 29, 12, 34, 56, 789), Some(1_709_210_096_789));
        assert_eq!(civil_to_epoch_ms(9999, 12, 31, 23, 59, 59, 999), Some(MAX_ISO_MS));
        assert_eq!(civil_to_epoch_ms(1969, 12, 31, 23, 59, 59, 999), None);
    }

    #[test]
    fn consecutive_valid_dates_are_consecutive_days() {
        let mut prev: Option<u64> = None;
        for year in [0u32, 1, 4, 99, 100, 399, 400, 1899, 1900, 1969, 1970, 2000, 2024, 2026, 2100, 9999] {
            for month in 1..=12u32 {
                for day in 1..=days_in_month(year, month) {
                    let d = days_from_civil(year, month, day).unwrap();
                    if let Some(p) = prev {
                        if day > 1 || month > 1 {
                            assert_eq!(d, p + 1, "{year}-{month}-{day}");
                        }
                    }
                    prev = Some(d);
                }
            }
            prev = None;
        }
    }
}
