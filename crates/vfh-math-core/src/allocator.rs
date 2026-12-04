//! SSAE-10 — deterministic constrained allocator kernel (advisory until SSAE-14).
//!
//! Selects a bounded subset of candidate source actions under hard feasibility,
//! a multi-resource budget, a global cap `k_max` and a per-host-domain cap. It
//! never reads a score to decide feasibility: a forbidden action (authority,
//! opt-out, cooldown, policy — computed upstream into `feasible`) is never
//! selected however high its score (hard-gate dominance).
//!
//! Determinism: candidates must be supplied strictly ordered by [`precedes`]
//! (score descending, id ascending; ids unique). Any other order is rejected
//! (`None`), so the output is a function of the candidate *set*.
//!
//! Proved pieces (Lean, `VfhMathWave2.lean` SSAE-10 section): [`fits`],
//! [`add_resources`], [`may_admit`], [`precedes`] specifications and the greedy
//! fold invariants over a list model. [`allocate`] itself is checked by Kani for
//! bounded sizes and by Rust tests; see the handoff for the remaining gap.

/// Additive resources one action consumes (all exact integers).
#[derive(Clone, Copy)]
pub struct Resources {
    pub requests: u64,
    pub rows_read: u64,
    pub rows_written: u64,
    pub ai_units: u64,
}

/// One candidate source action.
#[derive(Clone, Copy)]
pub struct Candidate {
    pub id: u64,
    pub score: u64,
    pub host: u32,
    pub feasible: bool,
    pub cost: Resources,
}

/// `used + cost <= budget` in every resource, without overflow. False when
/// `used` already exceeds `budget` in any resource.
pub fn fits(used: Resources, cost: Resources, budget: Resources) -> bool {
    used.requests <= budget.requests
        && cost.requests <= budget.requests - used.requests
        && used.rows_read <= budget.rows_read
        && cost.rows_read <= budget.rows_read - used.rows_read
        && used.rows_written <= budget.rows_written
        && cost.rows_written <= budget.rows_written - used.rows_written
        && used.ai_units <= budget.ai_units
        && cost.ai_units <= budget.ai_units - used.ai_units
}

/// Saturating componentwise sum (exact whenever [`fits`] held).
pub fn add_resources(a: Resources, b: Resources) -> Resources {
    Resources {
        requests: a.requests.saturating_add(b.requests),
        rows_read: a.rows_read.saturating_add(b.rows_read),
        rows_written: a.rows_written.saturating_add(b.rows_written),
        ai_units: a.ai_units.saturating_add(b.ai_units),
    }
}

/// One greedy admission decision. Score is deliberately not an input.
pub fn may_admit(
    feasible: bool,
    used: Resources,
    cost: Resources,
    budget: Resources,
    selected: u32,
    k_max: u32,
    host_count: u32,
    host_cap: u32,
) -> bool {
    feasible && selected < k_max && host_count < host_cap && fits(used, cost, budget)
}

/// Strict total order on (score desc, id asc).
pub fn precedes(score_a: u64, id_a: u64, score_b: u64, id_b: u64) -> bool {
    score_a > score_b || (score_a == score_b && id_a < id_b)
}

/// Greedy single pass. Writes `selected[i]` and per-host counts, returns the
/// number selected, or `None` (and writes nothing) when the input is not
/// strictly [`precedes`]-ordered, a host index is out of range, or the output
/// slices do not match the input length.
pub fn allocate(
    cands: &[Candidate],
    budget: Resources,
    k_max: u32,
    host_cap: u32,
    host_counts: &mut [u32],
    selected: &mut [bool],
) -> Option<u32> {
    let n = cands.len();
    if selected.len() != n {
        return None;
    }
    // Validate before writing anything (no early return inside loops, for Aeneas).
    let mut valid = true;
    let mut i: usize = 0;
    while i < n {
        if cands[i].host as usize >= host_counts.len() {
            valid = false;
        } else if i > 0 && !precedes(cands[i - 1].score, cands[i - 1].id, cands[i].score, cands[i].id) {
            valid = false;
        }
        i += 1;
    }
    if !valid {
        return None;
    }
    let mut h: usize = 0;
    while h < host_counts.len() {
        host_counts[h] = 0;
        h += 1;
    }
    let mut used = Resources { requests: 0, rows_read: 0, rows_written: 0, ai_units: 0 };
    let mut count: u32 = 0;
    let mut j: usize = 0;
    while j < n {
        let c = cands[j];
        let host = c.host as usize;
        if may_admit(c.feasible, used, c.cost, budget, count, k_max, host_counts[host], host_cap) {
            used = add_resources(used, c.cost);
            count += 1;
            host_counts[host] += 1;
            selected[j] = true;
        } else {
            selected[j] = false;
        }
        j += 1;
    }
    Some(count)
}

#[cfg(test)]
mod tests {
    use super::*;

    const Z: Resources = Resources { requests: 0, rows_read: 0, rows_written: 0, ai_units: 0 };

    fn r(q: u64, rd: u64, w: u64, a: u64) -> Resources {
        Resources { requests: q, rows_read: rd, rows_written: w, ai_units: a }
    }
    fn c(id: u64, score: u64, host: u32, feasible: bool, cost: Resources) -> Candidate {
        Candidate { id, score, host, feasible, cost }
    }
    fn le(a: Resources, b: Resources) -> bool {
        a.requests <= b.requests && a.rows_read <= b.rows_read && a.rows_written <= b.rows_written && a.ai_units <= b.ai_units
    }

    #[test]
    fn hard_gate_dominates_score() {
        let cands = [c(1, u64::MAX, 0, false, Z), c(2, 1, 0, true, Z)];
        let (mut hc, mut sel) = ([0u32; 1], [false; 2]);
        assert_eq!(allocate(&cands, r(9, 9, 9, 9), 5, 5, &mut hc, &mut sel), Some(1));
        assert_eq!(sel, [false, true]);
    }

    #[test]
    fn budget_kmax_and_host_caps() {
        let cands = [
            c(1, 9, 0, true, r(1, 10, 0, 0)),
            c(2, 8, 0, true, r(1, 10, 0, 0)),
            c(3, 7, 0, true, r(1, 10, 0, 0)),
            c(4, 6, 1, true, r(1, 95, 0, 0)),
            c(5, 5, 1, true, r(1, 1, 0, 0)),
        ];
        let (mut hc, mut sel) = ([0u32; 2], [false; 5]);
        // host cap 2 drops id 3; rows_read budget 100 drops id 4; k_max 3 stops after id 5.
        assert_eq!(allocate(&cands, r(10, 100, 0, 0), 3, 2, &mut hc, &mut sel), Some(3));
        assert_eq!(sel, [true, true, false, false, true]);
        assert_eq!(hc, [2, 1]);
    }

    #[test]
    fn rejects_unordered_or_malformed_input() {
        let (mut hc, mut sel) = ([7u32; 1], [true; 2]);
        let tie_wrong = [c(2, 5, 0, true, Z), c(1, 5, 0, true, Z)];
        assert_eq!(allocate(&tie_wrong, r(1, 1, 1, 1), 9, 9, &mut hc, &mut sel), None);
        let dup = [c(1, 5, 0, true, Z), c(1, 5, 0, true, Z)];
        assert_eq!(allocate(&dup, r(1, 1, 1, 1), 9, 9, &mut hc, &mut sel), None);
        let bad_host = [c(1, 5, 3, true, Z), c(2, 4, 0, true, Z)];
        assert_eq!(allocate(&bad_host, r(1, 1, 1, 1), 9, 9, &mut hc, &mut sel), None);
        assert_eq!((hc, sel), ([7], [true, true]), "rejection writes nothing");
        let mut short = [false; 1];
        assert_eq!(allocate(&dup[..1], Z, 1, 1, &mut hc, &mut short), Some(1));
        assert_eq!(allocate(&tie_wrong, Z, 1, 1, &mut hc, &mut short), None);
    }

    /// Exhaustive small-domain check of every global invariant.
    #[test]
    fn exhaustive_invariants() {
        let costs = [Z, r(1, 0, 0, 0), r(0, 3, 1, 0), r(2, 2, 2, 1)];
        let mut checked = 0u32;
        for mask in 0u32..(1 << 12) {
            let n = 3usize;
            let mut cands = [c(0, 0, 0, true, Z); 3];
            for i in 0..n {
                let bits = (mask >> (4 * i)) & 0xF;
                cands[i] = c(i as u64, (n - i) as u64, bits & 1, bits & 2 != 0, costs[(bits >> 2) as usize]);
            }
            for &(k_max, host_cap) in &[(0u32, 1u32), (1, 1), (2, 1), (3, 2), (3, 3)] {
                let budget = r(2, 4, 2, 1);
                let (mut hc, mut sel) = ([0u32; 2], [false; 3]);
                let got = allocate(&cands, budget, k_max, host_cap, &mut hc, &mut sel).unwrap();
                let mut used = Z;
                let mut per_host = [0u32; 2];
                for i in 0..n {
                    if sel[i] {
                        assert!(cands[i].feasible, "hard gate");
                        used = add_resources(used, cands[i].cost);
                        per_host[cands[i].host as usize] += 1;
                    }
                }
                assert!(le(used, budget), "budget");
                assert_eq!(got as usize, sel.iter().filter(|s| **s).count());
                assert!(got <= k_max && per_host.iter().all(|h| *h <= host_cap));
                assert_eq!(per_host, hc);
                checked += 1;
            }
        }
        assert_eq!(checked, 5 * 4096);
    }

    #[test]
    fn precedes_is_a_strict_total_order() {
        let pts = [(0u64, 0u64), (0, 1), (1, 0), (1, 1), (u64::MAX, 0), (u64::MAX, u64::MAX)];
        for &a in &pts {
            assert!(!precedes(a.0, a.1, a.0, a.1));
            for &b in &pts {
                if a != b {
                    assert!(precedes(a.0, a.1, b.0, b.1) ^ precedes(b.0, b.1, a.0, a.1));
                }
                for &d in &pts {
                    if precedes(a.0, a.1, b.0, b.1) && precedes(b.0, b.1, d.0, d.1) {
                        assert!(precedes(a.0, a.1, d.0, d.1));
                    }
                }
            }
        }
    }
}
