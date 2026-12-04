//! MATH-05 (qualification / selective prediction) and MATH-11 (AI cascade gate).
//!
//! Integer port of `decideAutoPublish` in `scripts/lake/auto-publish-policy.ts`:
//! opt-out REJECT, small-sample HOLD, PH-rate reject floor (5%), Wilson lower
//! bound publish floor (20%, z = 1.96), and the Jev band (Jev decides only when
//! the math did not clear, and only at confidence >= 0.70; Jev cannot veto a
//! cleared cohort).
//!
//! The Wilson comparison is exact. With `p = s/n`, the Wilson lower bound `L`
//! is the smaller root of `g(f) = n (p - f)^2 - z^2 f (1 - f)`, and `g(p) <= 0`,
//! so for `0 <= f < 1`: `L >= f  <=>  f <= p  and  g(f) >= 0`. With
//! `f = a/b`, `z^2 = c/d` and multiplying by `n b^2 d > 0`:
//! `L >= a/b  <=>  s b >= n a  and  d (s b - n a)^2 >= c n a (b - a)`.
//! All products fit in `u128` for the declared input widths.

pub const MIN_JOBS_FOR_RATE: u32 = 3;
/// `REJECT_PH_RATE_FLOOR = 0.05 = 1/20`.
pub const REJECT_FLOOR_DEN: u32 = 20;
/// `PUBLISH_PH_RATE_FLOOR = 0.2 = 1/5`.
pub const PUBLISH_FLOOR_NUM: u16 = 1;
pub const PUBLISH_FLOOR_DEN: u16 = 5;
/// `WILSON_Z = 1.96`, so `z^2 = 3.8416 = 2401/625`.
pub const WILSON_Z_SQ_NUM: u16 = 2401;
pub const WILSON_Z_SQ_DEN: u16 = 625;
/// `JEV_MIN_CONFIDENCE = 0.7`, in permille.
pub const JEV_MIN_CONFIDENCE_PERMILLE: u32 = 700;

/// Exact `wilsonLower(s, n, z) >= a / b` with `z^2 = c / d`. Returns `false` on
/// the TypeScript `null` cases (`n == 0`, `s > n`) and on an invalid floor
/// (`b == 0`, `a >= b`) or `d == 0`.
pub fn wilson_lower_at_least(s: u32, n: u32, a: u16, b: u16, c: u16, d: u16) -> bool {
    if n == 0 || s > n || b == 0 || a >= b || d == 0 {
        return false;
    }
    let sb: u128 = (s as u128) * (b as u128);
    let na: u128 = (n as u128) * (a as u128);
    if sb < na {
        return false;
    }
    let diff: u128 = sb - na;
    let lhs: u128 = (d as u128) * (diff * diff);
    let rhs: u128 = (c as u128) * (n as u128) * (a as u128) * ((b - a) as u128);
    lhs >= rhs
}

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum PublishAction {
    Publish,
    Hold,
    Reject,
}

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum JevChoice {
    Admit,
    Shadow,
    Reject,
}

/// Math clearance: Wilson lower bound of `min(qualified, total) / total` clears 20%.
pub fn math_cleared(qualified: u32, total: u32) -> bool {
    let s = if qualified <= total { qualified } else { total };
    wilson_lower_at_least(s, total, PUBLISH_FLOOR_NUM, PUBLISH_FLOOR_DEN, WILSON_Z_SQ_NUM, WILSON_Z_SQ_DEN)
}

/// MATH-11 gate: Jev's verdict is executed only when the math did not clear and
/// its confidence reaches the accepted floor.
pub fn jev_may_decide(cleared: bool, jev_confidence_permille: u32) -> bool {
    !cleared && jev_confidence_permille >= JEV_MIN_CONFIDENCE_PERMILLE
}

/// The action ladder of `decideAutoPublish` before concentration allowance.
pub fn decide_publish_action(
    opt_out: bool,
    qualified: u32,
    total: u32,
    jev: Option<JevChoice>,
    jev_confidence_permille: u32,
) -> PublishAction {
    if opt_out {
        return PublishAction::Reject;
    }
    if qualified == 0 || total < MIN_JOBS_FOR_RATE {
        return PublishAction::Hold;
    }
    // phRate < 0.05  <=>  qualified * 20 < total
    if (qualified as u64) * (REJECT_FLOOR_DEN as u64) < total as u64 {
        return PublishAction::Reject;
    }
    let cleared = math_cleared(qualified, total);
    if cleared {
        return PublishAction::Publish;
    }
    if jev_may_decide(cleared, jev_confidence_permille) {
        match jev {
            Some(JevChoice::Admit) => PublishAction::Publish,
            Some(JevChoice::Reject) => PublishAction::Reject,
            Some(JevChoice::Shadow) => PublishAction::Hold,
            None => PublishAction::Hold,
        }
    } else {
        PublishAction::Hold
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn ts_wilson(s: u32, n: u32) -> f64 {
        let z = 1.96f64;
        let (s, n) = (s as f64, n as f64);
        let ph = s / n;
        let z2 = z * z;
        let den = 1.0 + z2 / n;
        let center = ph + z2 / (2.0 * n);
        let margin = z * (ph * (1.0 - ph) / n + z2 / (4.0 * n * n)).sqrt();
        (center - margin) / den
    }

    #[test]
    fn exact_wilson_matches_float_away_from_the_boundary() {
        let mut checked = 0;
        for n in 1..=400u32 {
            for s in 0..=n {
                let w = ts_wilson(s, n);
                if (w - 0.2).abs() < 1e-9 { continue; }
                assert_eq!(math_cleared(s, n), w >= 0.2, "s={s} n={n} w={w}");
                checked += 1;
            }
        }
        assert!(checked > 80_000);
        assert!(!wilson_lower_at_least(1, 0, 1, 5, 2401, 625));
        assert!(!wilson_lower_at_least(3, 2, 1, 5, 2401, 625));
        assert!(wilson_lower_at_least(u32::MAX, u32::MAX, 1, 5, 2401, 625));
        assert!(wilson_lower_at_least(0, 10, 0, 5, 2401, 625));
    }

    #[test]
    fn ladder_fixtures() {
        assert_eq!(decide_publish_action(true, 50, 50, Some(JevChoice::Admit), 999), PublishAction::Reject);
        assert_eq!(decide_publish_action(false, 0, 50, Some(JevChoice::Admit), 999), PublishAction::Hold);
        assert_eq!(decide_publish_action(false, 2, 2, None, 0), PublishAction::Hold);
        assert_eq!(decide_publish_action(false, 1, 100, Some(JevChoice::Admit), 999), PublishAction::Reject);
        assert_eq!(decide_publish_action(false, 40, 50, Some(JevChoice::Reject), 999), PublishAction::Publish);
        assert_eq!(decide_publish_action(false, 5, 50, Some(JevChoice::Admit), 700), PublishAction::Publish);
        assert_eq!(decide_publish_action(false, 5, 50, Some(JevChoice::Admit), 699), PublishAction::Hold);
        assert_eq!(decide_publish_action(false, 5, 50, Some(JevChoice::Reject), 800), PublishAction::Reject);
        assert_eq!(decide_publish_action(false, 5, 50, Some(JevChoice::Shadow), 800), PublishAction::Hold);
    }
}
