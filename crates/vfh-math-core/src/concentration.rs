//! MATH-08 — exact portfolio concentration ceilings.
//!
//! Integer port of `packages/scraper/portfolio-concentration.ts`
//! (`TOP_SOURCE_SHARE_MAX = 0.25`, `TOP_PROVIDER_FAMILY_SHARE_MAX = 0.4`, empty
//! book = UNKNOWN, share strictly above the ceiling = BREACH) and of `shareRoom` /
//! `concentrationAllowance` in `scripts/lake/auto-publish-policy.ts`.
//!
//! The TypeScript `shareRoom` computes `floor((c*T - cur)/(1 - c) + 1e-9)` in
//! floating point. Here the ceiling is the exact rational `num/den` and the room
//! is the exact largest `k` with `(cur + k) * den <= num * (T + k)`.

pub const SOURCE_SHARE_MAX_NUM: u64 = 1;
pub const SOURCE_SHARE_MAX_DEN: u64 = 4;
pub const FAMILY_SHARE_MAX_NUM: u64 = 2;
pub const FAMILY_SHARE_MAX_DEN: u64 = 5;
/// `MIN_INVENTORY_FOR_CONCENTRATION`: ceilings are not applied on a tiny board.
pub const MIN_INVENTORY_FOR_CONCENTRATION: u64 = 100;

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum ConcentrationStatus {
    Unknown,
    Ok,
    Breach,
}

/// Exact `count / total > num / den`.
pub fn share_exceeds(count: u64, total: u64, num: u64, den: u64) -> bool {
    (count as u128) * (den as u128) > (num as u128) * (total as u128)
}

/// Status of the top share. Empty book stays UNKNOWN; equality is OK.
pub fn concentration_status(top: u64, total: u64, num: u64, den: u64) -> ConcentrationStatus {
    if total == 0 {
        ConcentrationStatus::Unknown
    } else if share_exceeds(top, total, num, den) {
        ConcentrationStatus::Breach
    } else {
        ConcentrationStatus::Ok
    }
}

/// Exact headroom: the largest `k <= ready` such that publishing `k` more items
/// from this group keeps `(current + k) / (total + k) <= num / den`. A ceiling
/// outside `(0, 1)` imposes no bound (returns `ready`), as in TypeScript.
pub fn share_room(current: u64, total: u64, num: u64, den: u64, ready: u64) -> u64 {
    if num == 0 || num >= den {
        return ready;
    }
    let cap: u128 = (num as u128) * (total as u128);
    let used: u128 = (current as u128) * (den as u128);
    if used >= cap {
        return 0;
    }
    let room: u128 = (cap - used) / ((den - num) as u128);
    if room >= ready as u128 {
        ready
    } else {
        room as u64
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum AllowanceStatus {
    /// Board below `MIN_INVENTORY_FOR_CONCENTRATION`; ceilings not applied.
    Unknown,
    Allowed,
    Blocked,
}

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub struct Allowance {
    pub allowed: u64,
    pub status: AllowanceStatus,
}

/// Publish allowance for one source given current source / family counts on an
/// active board of `total` items. Enforces both ceilings separately.
pub fn concentration_allowance(source_now: u64, family_now: u64, total: u64, ready: u64) -> Allowance {
    if total < MIN_INVENTORY_FOR_CONCENTRATION {
        return Allowance { allowed: ready, status: AllowanceStatus::Unknown };
    }
    let by_source = share_room(source_now, total, SOURCE_SHARE_MAX_NUM, SOURCE_SHARE_MAX_DEN, ready);
    let by_family = share_room(family_now, total, FAMILY_SHARE_MAX_NUM, FAMILY_SHARE_MAX_DEN, by_source);
    if by_family == 0 {
        Allowance { allowed: 0, status: AllowanceStatus::Blocked }
    } else {
        Allowance { allowed: by_family, status: AllowanceStatus::Allowed }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn ts_share_room(current: f64, total: f64, ceiling: f64) -> u64 {
        let room = (ceiling * total - current) / (1.0 - ceiling);
        if !room.is_finite() { return 0; }
        (room + 1e-9).floor().max(0.0) as u64
    }

    #[test]
    fn status_fixtures() {
        assert_eq!(concentration_status(0, 0, 1, 4), ConcentrationStatus::Unknown);
        assert_eq!(concentration_status(25, 100, 1, 4), ConcentrationStatus::Ok);
        assert_eq!(concentration_status(26, 100, 1, 4), ConcentrationStatus::Breach);
        assert_eq!(concentration_status(40, 100, 2, 5), ConcentrationStatus::Ok);
        assert_eq!(concentration_status(41, 100, 2, 5), ConcentrationStatus::Breach);
        // Live 2026-12-04 measurement: we-work-remotely 74.0% of 30d net-new is a breach at 40%.
        assert_eq!(concentration_status(740, 1000, 2, 5), ConcentrationStatus::Breach);
    }

    #[test]
    fn room_is_exact_and_maximal() {
        for total in 0..220u64 {
            for current in 0..=total {
                for &(num, den) in &[(1u64, 4u64), (2, 5)] {
                    let k = share_room(current, total, num, den, u64::MAX);
                    if current * den <= num * total {
                        assert!((current + k) * den <= num * (total + k));
                        assert!((current + k + 1) * den > num * (total + k + 1));
                    } else {
                        assert_eq!(k, 0);
                    }
                    let ts = ts_share_room(current as f64, total as f64, num as f64 / den as f64);
                    assert_eq!(k, ts, "parity with TS shareRoom at cur={current} total={total} {num}/{den}");
                }
            }
        }
    }

    #[test]
    fn allowance_respects_both_ceilings() {
        assert_eq!(concentration_allowance(0, 0, 50, 7), Allowance { allowed: 7, status: AllowanceStatus::Unknown });
        assert_eq!(concentration_allowance(50, 50, 100, 10), Allowance { allowed: 0, status: AllowanceStatus::Blocked });
        let a = concentration_allowance(10, 30, 100, 1000);
        assert_eq!(a.status, AllowanceStatus::Allowed);
        assert!((10 + a.allowed) * 4 <= 100 + a.allowed);
        assert!((30 + a.allowed) * 5 <= 2 * (100 + a.allowed));
    }
}
