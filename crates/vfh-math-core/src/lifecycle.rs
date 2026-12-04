//! MATH-06 — controlled transitions and collection authority.
//!
//! Exact port of the ADR-006 two-axis state topology in
//! `packages/scraper/source-lifecycle.ts`: `OPERATIONAL_EDGES`,
//! `isValidOperationalTransition`, `isComplianceAllowsShadowCanaryActive`, and
//! `canEnterShadow`. [`may_collect`] states the rule "only `allowed` /
//! `conditional`, non-opted-out sources may run shadow/canary/active", which is
//! the guard a scheduler must evaluate before polling (so `needs_review` and
//! `paused` sources are never fetched).

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum ComplianceState {
    NeedsReview,
    Allowed,
    Conditional,
    AwaitingPermission,
    Blocked,
    Deprecated,
}

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub enum OperationalState {
    Candidate,
    Shadow,
    Canary,
    Active,
    ReviewDue,
    Degraded,
    Quarantined,
    Paused,
    Retired,
}

/// Directed edge check, identical to `OPERATIONAL_EDGES` (self-loops allowed).
pub fn is_valid_operational_transition(from: OperationalState, to: OperationalState) -> bool {
    use OperationalState::*;
    match from {
        Candidate => matches!(to, Candidate | Shadow | Paused | Retired),
        Shadow => matches!(to, Shadow | Canary | ReviewDue | Paused | Quarantined | Retired),
        Canary => matches!(to, Canary | Shadow | Active | Paused | Quarantined | Degraded | Retired),
        Active => matches!(to, Active | ReviewDue | Degraded | Quarantined | Paused | Retired),
        ReviewDue => matches!(to, ReviewDue | Active | Paused | Retired),
        Degraded => matches!(to, Degraded | Quarantined | Paused | Active | Retired),
        Quarantined => matches!(to, Quarantined | Paused | Retired | Active),
        Paused => matches!(to, Paused | Candidate | Retired),
        Retired => matches!(to, Retired),
    }
}

pub fn compliance_allows_collection(c: ComplianceState) -> bool {
    matches!(c, ComplianceState::Allowed | ComplianceState::Conditional)
}

/// `canEnterShadow(...).ok`.
pub fn can_enter_shadow(c: ComplianceState, op: OperationalState, opt_out: bool) -> bool {
    !opt_out && compliance_allows_collection(c) && op == OperationalState::Candidate
}

/// A source may be fetched only in a data-collection state with collection
/// authority and no opt-out.
pub fn may_collect(c: ComplianceState, op: OperationalState, opt_out: bool) -> bool {
    !opt_out
        && compliance_allows_collection(c)
        && matches!(op, OperationalState::Shadow | OperationalState::Canary | OperationalState::Active)
}

#[cfg(test)]
mod tests {
    use super::*;
    use ComplianceState as C;
    use OperationalState as O;

    const OPS: [O; 9] = [O::Candidate, O::Shadow, O::Canary, O::Active, O::ReviewDue, O::Degraded, O::Quarantined, O::Paused, O::Retired];
    const CS: [C; 6] = [C::NeedsReview, C::Allowed, C::Conditional, C::AwaitingPermission, C::Blocked, C::Deprecated];

    #[test]
    fn edge_count_matches_typescript_graph() {
        // TS OPERATIONAL_EDGES has 3+5+6+5+3+4+3+2+0 = 31 non-self edges.
        let mut n = 0;
        for a in OPS { for b in OPS { if a != b && is_valid_operational_transition(a, b) { n += 1; } } }
        assert_eq!(n, 31);
        for a in OPS { assert!(is_valid_operational_transition(a, a)); }
        for b in OPS { assert_eq!(is_valid_operational_transition(O::Retired, b), b == O::Retired); }
        assert!(!is_valid_operational_transition(O::Candidate, O::Active));
    }

    #[test]
    fn needs_review_and_paused_are_never_collected() {
        for op in OPS { assert!(!may_collect(C::NeedsReview, op, false)); assert!(!may_collect(C::Allowed, op, true)); }
        for c in CS { assert!(!may_collect(c, O::Paused, false)); }
        assert!(may_collect(C::Allowed, O::Active, false));
        assert!(can_enter_shadow(C::Conditional, O::Candidate, false));
        assert!(!can_enter_shadow(C::NeedsReview, O::Candidate, false));
    }
}
