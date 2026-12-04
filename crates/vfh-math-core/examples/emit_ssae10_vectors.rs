//! Emit deterministic SSAE-10 allocator parity vectors for the TypeScript port.
//!
//! Zero dependencies. Every input is a non-negative JS safe integer so the
//! generated JSON can be consumed directly by packages/scraper/ssae10-allocator.
//!
//! Run from crates/vfh-math-core:
//!   cargo run --example emit_ssae10_vectors

use core::cmp::Ordering;

use vfh_math_core::allocator::{allocate, precedes, Candidate, Resources};

const JS_MAX_SAFE_INTEGER: u64 = 9_007_199_254_740_991;

const Z: Resources = Resources {
    requests: 0,
    rows_read: 0,
    rows_written: 0,
    ai_units: 0,
};

struct Lcg {
    state: u64,
}

impl Lcg {
    fn new(seed: u64) -> Self {
        Self { state: seed }
    }

    fn next_u64(&mut self) -> u64 {
        self.state = self
            .state
            .wrapping_mul(6_364_136_223_846_793_005)
            .wrapping_add(1_442_695_040_888_963_407);
        self.state
    }

    fn below(&mut self, bound: u64) -> u64 {
        if bound == 0 {
            0
        } else {
            self.next_u64() % bound
        }
    }
}

fn assert_safe(value: u64) {
    assert!(
        value <= JS_MAX_SAFE_INTEGER,
        "vector value {value} exceeds JS_MAX_SAFE_INTEGER"
    );
}

fn resources_json(r: Resources) -> String {
    assert_safe(r.requests);
    assert_safe(r.rows_read);
    assert_safe(r.rows_written);
    assert_safe(r.ai_units);
    format!(
        "{{\"requests\":{},\"rowsRead\":{},\"rowsWritten\":{},\"aiUnits\":{}}}",
        r.requests, r.rows_read, r.rows_written, r.ai_units
    )
}

fn candidate_json(c: Candidate) -> String {
    assert_safe(c.id);
    assert_safe(c.score);
    format!(
        "{{\"id\":{},\"score\":{},\"host\":{},\"feasible\":{},\"cost\":{}}}",
        c.id,
        c.score,
        c.host,
        c.feasible,
        resources_json(c.cost)
    )
}

fn vector_json(
    cands: &[Candidate],
    budget: Resources,
    k_max: u32,
    host_cap: u32,
    host_slots: u32,
) -> String {
    for &c in cands {
        assert_safe(c.id);
        assert_safe(c.score);
    }
    let mut host_counts = vec![0u32; host_slots as usize];
    let mut selected = vec![false; cands.len()];
    let result = allocate(
        cands,
        budget,
        k_max,
        host_cap,
        &mut host_counts,
        &mut selected,
    );
    let expected = match result {
        Some(count) => {
            let selected_json = selected
                .iter()
                .map(|s| s.to_string())
                .collect::<Vec<_>>()
                .join(",");
            let host_counts_json = host_counts
                .iter()
                .map(|h| h.to_string())
                .collect::<Vec<_>>()
                .join(",");
            format!(
                "{{\"count\":{count},\"selected\":[{selected_json}],\"hostCounts\":[{host_counts_json}]}}"
            )
        }
        None => "{\"count\":null,\"selected\":null,\"hostCounts\":null}".to_string(),
    };
    let candidates_json = cands
        .iter()
        .map(|&c| candidate_json(c))
        .collect::<Vec<_>>()
        .join(",");
    format!(
        "{{\"candidates\":[{candidates_json}],\"budget\":{},\"kMax\":{k_max},\"hostCap\":{host_cap},\"hostSlots\":{host_slots},\"expected\":{expected}}}",
        resources_json(budget)
    )
}

fn r(requests: u64, rows_read: u64, rows_written: u64, ai_units: u64) -> Resources {
    Resources {
        requests,
        rows_read,
        rows_written,
        ai_units,
    }
}

fn c(id: u64, score: u64, host: u32, feasible: bool, cost: Resources) -> Candidate {
    Candidate {
        id,
        score,
        host,
        feasible,
        cost,
    }
}

fn sort_candidates(cands: &mut [Candidate]) {
    cands.sort_by(|a, b| {
        if precedes(a.score, a.id, b.score, b.id) {
            Ordering::Less
        } else if precedes(b.score, b.id, a.score, a.id) {
            Ordering::Greater
        } else {
            Ordering::Equal
        }
    });
}

fn lcg_vector(index: u64) -> String {
    let mut rng = Lcg::new(0x9E37_79B9_7F4A_7C15 ^ (index.wrapping_mul(0x1000_0000_01B3)));
    let host_slots = 1 + rng.below(4) as u32;
    let n = 1 + rng.below(30) as usize;
    let base_id = rng.below(1_000_000);
    let mut cands = Vec::with_capacity(n);
    for i in 0..n {
        let id = base_id + i as u64;
        let score = rng.below(1000);
        let host = rng.below(host_slots as u64) as u32;
        let feasible = rng.below(5) != 0;
        let cost = r(rng.below(21), rng.below(21), rng.below(21), rng.below(21));
        cands.push(c(id, score, host, feasible, cost));
    }
    sort_candidates(&mut cands);
    let budget = r(
        rng.below(201),
        rng.below(201),
        rng.below(201),
        rng.below(201),
    );
    let k_max = rng.below(n as u64 + 3) as u32;
    let host_cap = rng.below(host_slots as u64 + 3) as u32;
    vector_json(&cands, budget, k_max, host_cap, host_slots)
}

fn main() {
    let mut rows = Vec::new();

    // Hard gate: an infeasible maximum-score action is never selected.
    rows.push(vector_json(
        &[c(1, JS_MAX_SAFE_INTEGER, 0, false, Z), c(2, 1, 0, true, Z)],
        r(9, 9, 9, 9),
        5,
        5,
        1,
    ));

    // Budget exhaustion per resource (each pair shares one saturated resource).
    rows.push(vector_json(
        &[
            c(1, 10, 0, true, r(5, 0, 0, 0)),
            c(2, 9, 0, true, r(1, 0, 0, 0)),
        ],
        r(5, 100, 100, 100),
        10,
        10,
        1,
    ));
    rows.push(vector_json(
        &[
            c(1, 10, 0, true, r(0, 5, 0, 0)),
            c(2, 9, 0, true, r(0, 1, 0, 0)),
        ],
        r(100, 5, 100, 100),
        10,
        10,
        1,
    ));
    rows.push(vector_json(
        &[
            c(1, 10, 0, true, r(0, 0, 5, 0)),
            c(2, 9, 0, true, r(0, 0, 1, 0)),
        ],
        r(100, 100, 5, 100),
        10,
        10,
        1,
    ));
    rows.push(vector_json(
        &[
            c(1, 10, 0, true, r(0, 0, 0, 5)),
            c(2, 9, 0, true, r(0, 0, 0, 1)),
        ],
        r(100, 100, 100, 5),
        10,
        10,
        1,
    ));

    // Global cap and per-host cap both zero.
    rows.push(vector_json(
        &[c(1, 10, 0, true, Z)],
        r(100, 100, 100, 100),
        0,
        10,
        1,
    ));
    rows.push(vector_json(
        &[c(1, 10, 0, true, Z)],
        r(100, 100, 100, 100),
        10,
        0,
        1,
    ));

    // Equal scores are broken by ascending id (budget admits only one).
    rows.push(vector_json(
        &[
            c(1, 5, 0, true, r(1, 0, 0, 0)),
            c(2, 5, 0, true, r(1, 0, 0, 0)),
        ],
        r(1, 100, 100, 100),
        10,
        10,
        1,
    ));

    // Rejected inputs return None and write nothing.
    rows.push(vector_json(
        &[c(1, 5, 0, true, Z), c(2, 6, 0, true, Z)],
        r(100, 100, 100, 100),
        10,
        10,
        1,
    ));
    rows.push(vector_json(
        &[c(1, 5, 0, true, Z), c(1, 5, 0, true, Z)],
        r(100, 100, 100, 100),
        10,
        10,
        1,
    ));
    rows.push(vector_json(
        &[c(1, 5, 2, true, Z)],
        r(100, 100, 100, 100),
        10,
        10,
        2,
    ));

    // Deterministic pseudo-random coverage.
    for index in 0..60 {
        rows.push(lcg_vector(index));
    }

    println!("{{\"allocate\":[{}]}}", rows.join(","));
}
