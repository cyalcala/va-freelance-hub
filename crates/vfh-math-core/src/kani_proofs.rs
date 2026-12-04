//! Kani bounded model-checking harnesses for the Wave 2 kernels.
//!
//! Run with `cargo kani -p vfh-math-core`. Every harness checks panic-freedom and
//! arithmetic-overflow-freedom (Kani's default checks) plus the stated property.
//! Inputs are fully symbolic unless a bound is stated. Where a kernel multiplies or
//! divides two symbolic values, the harness narrows them to `u8`/`u16` ranges so
//! CBMC stays fast; the full-width statements are proved in Lean (VfhMathWave2) and
//! Verus (proofs/vfh-verus).

use crate::allocation::{round_robin_share, ticks_to_sweep};
use crate::amdahl::amdahl_speedup;
use crate::calendar::{civil_to_epoch_ms, days_from_civil, days_in_month, is_valid_civil_date, MAX_ISO_MS, MAX_ISO_YEAR};
use crate::concentration::{
    concentration_allowance, share_room, AllowanceStatus, FAMILY_SHARE_MAX_DEN, FAMILY_SHARE_MAX_NUM,
    SOURCE_SHARE_MAX_DEN, SOURCE_SHARE_MAX_NUM,
};
use crate::coverage::{marginal_coverage, prefers_by_marginal_per_cost};
use crate::freshness::{classify_posting_age, is_prunable, retention_cutoff_ms, Freshness};
use crate::health::{classify_attempt, decide_failover, is_failure, AttemptOutcome, FailoverAction};
use crate::lifecycle::{is_valid_operational_transition, may_collect, ComplianceState, OperationalState};
use crate::polling::{host_hold_ms, next_eligible_ms, poll_interval_ms, retry_after_seconds_instant, DEFAULT_HOST_COOLDOWN_MS};
use crate::qualification::{decide_publish_action, math_cleared, wilson_lower_at_least, JevChoice, PublishAction};
use crate::queue::{bounded_admission, next_queue_depth};

const OPS: [OperationalState; 9] = [
    OperationalState::Candidate,
    OperationalState::Shadow,
    OperationalState::Canary,
    OperationalState::Active,
    OperationalState::ReviewDue,
    OperationalState::Degraded,
    OperationalState::Quarantined,
    OperationalState::Paused,
    OperationalState::Retired,
];
const COMPLIANCE: [ComplianceState; 6] = [
    ComplianceState::NeedsReview,
    ComplianceState::Allowed,
    ComplianceState::Conditional,
    ComplianceState::AwaitingPermission,
    ComplianceState::Blocked,
    ComplianceState::Deprecated,
];

fn small16() -> u64 {
    kani::any::<u16>() as u64
}

fn any_op() -> OperationalState {
    let i: usize = kani::any();
    kani::assume(i < OPS.len());
    OPS[i]
}

fn any_compliance() -> ComplianceState {
    let i: usize = kani::any();
    kani::assume(i < COMPLIANCE.len());
    COMPLIANCE[i]
}

fn any_jev() -> Option<JevChoice> {
    let i: u8 = kani::any();
    match i % 4 {
        0 => None,
        1 => Some(JevChoice::Admit),
        2 => Some(JevChoice::Shadow),
        _ => Some(JevChoice::Reject),
    }
}

// ---------- MATH-01 allocation ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k01_ticks_to_sweep_is_exact_ceiling() {
    let p: u64 = kani::any::<u8>() as u64;
    let k: u64 = kani::any::<u8>() as u64;
    match ticks_to_sweep(p, k) {
        None => assert!(k == 0),
        Some(t) => {
            assert!(k != 0);
            let t = t as u128;
            assert!(t * (k as u128) >= p as u128);
            assert!(t == 0 || (t - 1) * (k as u128) < p as u128);
        }
    }
}

#[kani::proof]
#[kani::solver(cadical)]
#[kani::unwind(6)]
fn k01_round_robin_shares_sum_to_budget() {
    let budget: u64 = small16();
    let n: u64 = kani::any();
    kani::assume(n >= 1 && n <= 4);
    let mut sum: u128 = 0;
    let mut i: u64 = 0;
    while i < n {
        let s = round_robin_share(budget, n, i).unwrap();
        assert!(s == budget / n || s == budget / n + 1);
        sum += s as u128;
        i += 1;
    }
    assert!(sum == budget as u128);
    assert!(round_robin_share(budget, n, n).is_none());
}

// ---------- MATH-02 queue ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k02_queue_conservation() {
    let q: u64 = kani::any();
    let a: u64 = kani::any();
    let c: u64 = kani::any();
    let total = q as u128 + a as u128;
    match next_queue_depth(q, a, c) {
        None => assert!(total > u64::MAX as u128),
        Some(n) => {
            let expect = if (c as u128) >= total { 0 } else { total - c as u128 };
            assert!(n as u128 == expect);
        }
    }
    let due: u64 = kani::any();
    let cap: u64 = kani::any();
    let adm = bounded_admission(due, cap);
    assert!(adm <= due && adm <= cap && (adm == due || adm == cap));
}

// ---------- MATH-03 coverage ----------

fn any_sorted<const N: usize>(len: usize) -> [u64; N] {
    let mut v = [0u64; N];
    let mut i = 0;
    while i < N {
        v[i] = kani::any();
        kani::assume(v[i] < 8);
        if i > 0 && i < len {
            kani::assume(v[i - 1] < v[i]);
        }
        i += 1;
    }
    v
}

#[kani::proof]
#[kani::solver(cadical)]
#[kani::unwind(10)]
fn k03_marginal_coverage_matches_brute_force() {
    let lc: usize = kani::any();
    let ln: usize = kani::any();
    kani::assume(lc <= 3 && ln <= 3);
    let cov: [u64; 3] = any_sorted::<3>(lc);
    let cand: [u64; 3] = any_sorted::<3>(ln);
    let got = marginal_coverage(&cov[..lc], &cand[..ln]);
    let mut brute = 0usize;
    let mut j = 0;
    while j < ln {
        let mut found = false;
        let mut i = 0;
        while i < lc {
            if cov[i] == cand[j] {
                found = true;
            }
            i += 1;
        }
        if !found {
            brute += 1;
        }
        j += 1;
    }
    assert!(got == brute);
    assert!(got <= ln);
}

#[kani::proof]
#[kani::solver(cadical)]
fn k03_preference_is_strict_order() {
    let ga: u64 = small16();
    let ca: u64 = small16();
    let gb: u64 = small16();
    let cb: u64 = small16();
    assert!(!prefers_by_marginal_per_cost(ga, ca, ga, ca));
    assert!(!(prefers_by_marginal_per_cost(ga, ca, gb, cb) && prefers_by_marginal_per_cost(gb, cb, ga, ca)));
}

// ---------- MATH-04 polling ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k04_backoff_and_cadence_envelope() {
    let r: u64 = kani::any();
    let s: u64 = kani::any();
    if let Some(t) = retry_after_seconds_instant(r, s) {
        assert!(t >= r && t <= MAX_ISO_MS && t as u128 == r as u128 + 1000 * s as u128);
    }
    let lim: u64 = kani::any();
    let retry: Option<u64> = if kani::any() { Some(kani::any()) } else { None };
    if let Some(n) = next_eligible_ms(lim, retry) {
        assert!(n > lim);
    }
    let cad: u64 = kani::any();
    if let Some(h) = host_hold_ms(lim, retry, cad) {
        // Authoritative hold: daily floor, cadence floor and Retry-After all respected,
        // and it never releases a host earlier than the proved next_eligible rule.
        assert!(h >= lim + DEFAULT_HOST_COOLDOWN_MS && h - lim >= cad);
        if let Some(t) = retry { assert!(h >= t); }
        if let Some(n) = next_eligible_ms(lim, retry) { assert!(h >= n); }
    }
    let min: u64 = small16();
    let max: u64 = small16();
    let k: u32 = kani::any::<u16>() as u32;
    let p = poll_interval_ms(min, max, k);
    assert!(p <= max);
    if min < max {
        assert!(p >= min);
    }
}

// ---------- MATH-05 / MATH-11 qualification ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k05_wilson_kernel_never_overflows() {
    let s: u32 = kani::any::<u8>() as u32;
    let n: u32 = kani::any::<u8>() as u32;
    let a: u16 = kani::any::<u8>() as u16;
    let b: u16 = kani::any::<u8>() as u16;
    let c: u16 = kani::any::<u8>() as u16;
    let d: u16 = kani::any::<u8>() as u16;
    let r = wilson_lower_at_least(s, n, a, b, c, d);
    if r {
        assert!(n != 0 && s <= n && b != 0 && a < b && d != 0);
    }
}

#[kani::proof]
#[kani::solver(cadical)]
fn k11_publish_ladder_is_safe() {
    let opt: bool = kani::any();
    let q: u32 = kani::any::<u8>() as u32;
    let t: u32 = kani::any::<u8>() as u32;
    let conf: u32 = kani::any();
    let jev = any_jev();
    let act = decide_publish_action(opt, q, t, jev, conf);
    if opt {
        assert!(act == PublishAction::Reject);
    }
    if act == PublishAction::Publish {
        assert!(!opt && q != 0 && t >= 3);
        assert!(math_cleared(q, t) || (conf >= 700 && jev == Some(JevChoice::Admit)));
    }
}

// ---------- MATH-06 lifecycle ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k06_lifecycle_guards() {
    let from = any_op();
    let to = any_op();
    let c = any_compliance();
    let opt: bool = kani::any();
    if from == OperationalState::Retired {
        assert!(!is_valid_operational_transition(from, to) || to == OperationalState::Retired);
    }
    if may_collect(c, from, opt) {
        assert!(!opt);
        assert!(c == ComplianceState::Allowed || c == ComplianceState::Conditional);
        assert!(from != OperationalState::Paused && from != OperationalState::Candidate);
        assert!(from != OperationalState::Retired && from != OperationalState::Quarantined);
    }
    assert!(!may_collect(ComplianceState::NeedsReview, from, opt));
}

// ---------- MATH-07 calendar and freshness ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k07_days_in_month_bounds() {
    let y: u32 = kani::any();
    let m: u32 = kani::any();
    let d = days_in_month(y, m);
    assert!(d >= 28 && d <= 31);
}

#[kani::proof]
#[kani::solver(cadical)]
fn k07_days_from_civil_consecutive() {
    let y: u32 = kani::any();
    let m: u32 = kani::any();
    let d: u32 = kani::any();
    kani::assume(is_valid_civil_date(y, m, d));
    let n = days_from_civil(y, m, d).unwrap();
    // next calendar day
    let (y2, m2, d2) = if d < days_in_month(y, m) {
        (y, m, d + 1)
    } else if m < 12 {
        (y, m + 1, 1)
    } else {
        (y + 1, 1, 1)
    };
    if y2 <= MAX_ISO_YEAR {
        assert!(days_from_civil(y2, m2, d2).unwrap() == n + 1);
    }
}

#[kani::proof]
#[kani::solver(cadical)]
fn k07_civil_to_epoch_ms_in_range() {
    let r = civil_to_epoch_ms(kani::any(), kani::any(), kani::any(), kani::any(), kani::any(), kani::any(), kani::any());
    if let Some(ms) = r {
        assert!(ms <= MAX_ISO_MS);
    }
}

#[kani::proof]
#[kani::solver(cadical)]
fn k07_freshness_and_prune() {
    let p: u64 = kani::any();
    let o: u64 = kani::any();
    let mx: u64 = kani::any();
    match classify_posting_age(p, o, mx) {
        Freshness::Future => assert!(p > o),
        Freshness::Stale => assert!(p <= o && o - p > mx),
        Freshness::WithinWindow => assert!(p <= o && o - p <= mx),
    }
    let now: u64 = kani::any();
    let days: u32 = kani::any();
    let cut = retention_cutoff_ms(now, days);
    assert!(cut <= now);
    let e: u64 = kani::any();
    assert!(is_prunable(e, now, days) == ((e as u128) + (days as u128) * 86_400_000 < now as u128));
}

// ---------- MATH-08 concentration ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k08_share_room_is_exact_maximum() {
    let cur: u64 = kani::any();
    let total: u64 = kani::any();
    let ready: u64 = kani::any();
    kani::assume(total <= u16::MAX as u64 && cur <= total && ready <= u16::MAX as u64);
    let (num, den) = if kani::any() {
        (SOURCE_SHARE_MAX_NUM, SOURCE_SHARE_MAX_DEN)
    } else {
        (FAMILY_SHARE_MAX_NUM, FAMILY_SHARE_MAX_DEN)
    };
    let k = share_room(cur, total, num, den, ready);
    assert!(k <= ready);
    let fits = |k: u64| (cur as u128 + k as u128) * den as u128 <= num as u128 * (total as u128 + k as u128);
    if fits(0) {
        assert!(fits(k));
        if k < ready {
            assert!(!fits(k + 1));
        }
    } else {
        assert!(k == 0);
    }
}

#[kani::proof]
#[kani::solver(cadical)]
fn k08_allowance_respects_both_ceilings() {
    let src: u64 = kani::any();
    let fam: u64 = kani::any();
    let total: u64 = kani::any();
    let ready: u64 = kani::any();
    kani::assume(src <= u16::MAX as u64 && fam <= u16::MAX as u64);
    kani::assume(total <= u16::MAX as u64 && ready <= u16::MAX as u64);
    let a = concentration_allowance(src, fam, total, ready);
    assert!(a.allowed <= ready);
    if a.status == AllowanceStatus::Allowed {
        let k = a.allowed as u128;
        assert!((src as u128 + k) * 4 <= total as u128 + k);
        assert!((fam as u128 + k) * 5 <= 2 * (total as u128 + k));
    }
}

// ---------- MATH-12 health ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k12_attempt_classes_and_failover() {
    let st: u16 = kani::any();
    let ok: bool = kani::any();
    let items: u32 = kani::any();
    let o = classify_attempt(st, ok, items);
    if o == AttemptOutcome::RateLimited || o == AttemptOutcome::HealthyEmpty {
        assert!(!is_failure(o));
    }
    let now: u64 = kani::any();
    let stale: u64 = kani::any();
    let last: Option<u64> = if kani::any() { Some(kani::any()) } else { None };
    let later: u64 = kani::any();
    kani::assume(later >= now);
    if decide_failover(now, last, stale) == FailoverAction::Takeover {
        assert!(decide_failover(later, last, stale) == FailoverAction::Takeover);
    }
    if last.is_none() {
        assert!(decide_failover(now, last, stale) == FailoverAction::Unknown);
    }
}

// ---------- MATH-13 amdahl ----------

#[kani::proof]
#[kani::solver(cadical)]
fn k13_amdahl_never_overflows() {
    let r = amdahl_speedup(
        kani::any::<u16>() as u32,
        kani::any::<u16>() as u32,
        kani::any::<u16>() as u32,
        kani::any::<u16>() as u32,
    );
    if let Some(s) = r {
        assert!(s.den > 0);
    }
}

#[kani::proof]
#[kani::solver(cadical)]
fn k13_amdahl_bounds_small() {
    let pn: u32 = kani::any::<u8>() as u32;
    let pd: u32 = kani::any::<u8>() as u32;
    let sn: u32 = kani::any::<u8>() as u32;
    let sd: u32 = kani::any::<u8>() as u32;
    kani::assume(pn < 16 && pd < 16 && sn < 16 && sd < 16);
    if let Some(s) = amdahl_speedup(pn, pd, sn, sd) {
        if sn >= sd {
            assert!(s.den <= s.num);
        } else {
            assert!(s.num <= s.den);
        }
    }
}

// ---------- SSAE-10 constrained allocator ----------

#[cfg(kani)]
fn any_res() -> crate::allocator::Resources {
    crate::allocator::Resources {
        requests: kani::any::<u8>() as u64,
        rows_read: kani::any::<u8>() as u64,
        rows_written: kani::any(),
        ai_units: kani::any(),
    }
}

#[kani::proof]
#[kani::unwind(5)]
#[kani::solver(cadical)]
fn k10_allocator_budget_caps_and_hard_gate() {
    use crate::allocator::{add_resources, allocate, Candidate};
    let mut cands = [Candidate { id: 0, score: 0, host: 0, feasible: false, cost: any_res() }; 3];
    for i in 0..3 {
        cands[i] = Candidate { id: kani::any(), score: kani::any(), host: kani::any::<u8>() as u32 % 2,
            feasible: kani::any(), cost: any_res() };
    }
    let budget = any_res();
    let k_max: u32 = kani::any::<u8>() as u32 % 4;
    let host_cap: u32 = kani::any::<u8>() as u32 % 3;
    let mut hc = [kani::any::<u32>(); 2];
    let mut sel = [kani::any::<bool>(); 3];
    if let Some(count) = allocate(&cands, budget, k_max, host_cap, &mut hc, &mut sel) {
        let mut used = crate::allocator::Resources { requests: 0, rows_read: 0, rows_written: 0, ai_units: 0 };
        let mut n = 0u32;
        let mut per = [0u32; 2];
        for i in 0..3 {
            if sel[i] {
                assert!(cands[i].feasible);
                used = add_resources(used, cands[i].cost);
                n += 1;
                per[cands[i].host as usize] += 1;
            }
        }
        assert!(used.requests <= budget.requests && used.rows_read <= budget.rows_read
            && used.rows_written <= budget.rows_written && used.ai_units <= budget.ai_units);
        assert!(n == count && count <= k_max && per[0] <= host_cap && per[1] <= host_cap);
        assert!(hc[0] == per[0] && hc[1] == per[1]);
    }
}
