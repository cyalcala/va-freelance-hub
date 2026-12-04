//! Emit deterministic MATH-08 parity vectors from the proved Rust reference.
//!
//! Zero dependencies. Prints one JSON object consumed by
//! `packages/scraper/fixtures/math08-vectors.json`; the supervisor runs this and
//! writes the fixture, it is not hand-written.

use vfh_math_core::concentration::{
    concentration_allowance, concentration_status, share_exceeds, share_room, AllowanceStatus,
    ConcentrationStatus,
};

const NUM_DEN: [(u64, u64); 2] = [(1, 4), (2, 5)];
const EDGE_CEILINGS: [(u64, u64); 3] = [(0, 4), (4, 4), (5, 4)];
const READY: [u64; 5] = [0, 1, 7, 50, 1000];

fn totals() -> Vec<u64> {
    let mut totals: Vec<u64> = (0..=130).step_by(13).collect();
    totals.extend_from_slice(&[99, 100, 101, 1000, 2498]);
    totals
}

fn currents(total: u64) -> Vec<u64> {
    let mut values = vec![
        0,
        total / 4,
        total / 4 + 1,
        2 * total / 5,
        2 * total / 5 + 1,
        total,
    ];
    values.retain(|&current| current <= total);
    values.sort_unstable();
    values.dedup();
    values
}

fn boundaries(total: u64) -> Vec<u64> {
    if total == 0 {
        vec![0]
    } else {
        vec![0, total]
    }
}

fn status_label(status: ConcentrationStatus) -> &'static str {
    match status {
        ConcentrationStatus::Unknown => "UNKNOWN",
        ConcentrationStatus::Ok => "OK",
        ConcentrationStatus::Breach => "BREACH",
    }
}

fn allowance_label(status: AllowanceStatus) -> &'static str {
    match status {
        AllowanceStatus::Unknown => "UNKNOWN",
        AllowanceStatus::Allowed => "ALLOWED",
        AllowanceStatus::Blocked => "BLOCKED",
    }
}

fn share_exceeds_row(count: u64, total: u64, num: u64, den: u64) -> String {
    format!(
        "{{\"count\":{count},\"total\":{total},\"num\":{num},\"den\":{den},\"expected\":{}}}",
        share_exceeds(count, total, num, den)
    )
}

fn status_row(top: u64, total: u64, num: u64, den: u64) -> String {
    format!(
        "{{\"top\":{top},\"total\":{total},\"num\":{num},\"den\":{den},\"expected\":\"{}\"}}",
        status_label(concentration_status(top, total, num, den))
    )
}

fn room_row(current: u64, total: u64, num: u64, den: u64, ready: u64) -> String {
    format!(
        "{{\"current\":{current},\"total\":{total},\"num\":{num},\"den\":{den},\"ready\":{ready},\"expected\":{}}}",
        share_room(current, total, num, den, ready)
    )
}

fn allowance_row(source_now: u64, family_now: u64, total: u64, ready: u64) -> String {
    let allowance = concentration_allowance(source_now, family_now, total, ready);
    format!(
        "{{\"sourceNow\":{source_now},\"familyNow\":{family_now},\"total\":{total},\"ready\":{ready},\"allowed\":{},\"status\":\"{}\"}}",
        allowance.allowed,
        allowance_label(allowance.status)
    )
}

fn main() {
    let totals = totals();
    let edge_totals = [0, 100, 1000, 2498];
    let edge_room_totals = [0, 1000, 2498];

    let mut share_exceeds_rows = Vec::new();
    let mut status_rows = Vec::new();
    let mut room_rows = Vec::new();
    let mut allowance_rows = Vec::new();

    for &total in &totals {
        for current in currents(total) {
            for &(num, den) in &NUM_DEN {
                share_exceeds_rows.push(share_exceeds_row(current, total, num, den));
                status_rows.push(status_row(current, total, num, den));
            }
            for &(num, den) in &NUM_DEN {
                for &ready in &READY {
                    room_rows.push(room_row(current, total, num, den, ready));
                }
            }
        }
    }

    for &total in &edge_totals {
        for current in boundaries(total) {
            for &(num, den) in &EDGE_CEILINGS {
                share_exceeds_rows.push(share_exceeds_row(current, total, num, den));
                status_rows.push(status_row(current, total, num, den));
            }
        }
    }

    for &total in &edge_room_totals {
        for current in boundaries(total) {
            for &(num, den) in &EDGE_CEILINGS {
                for &ready in &[0, 7, 1000] {
                    room_rows.push(room_row(current, total, num, den, ready));
                }
            }
        }
    }

    // Live 2026-12-04 shape: we-work-remotely 740 / 1000 against the 2/5 family cap.
    status_rows.push(status_row(740, 1000, 2, 5));

    for &total in &totals {
        for &ready in &READY {
            allowance_rows.push(allowance_row(total / 4, 2 * total / 5, total, ready));
        }
    }
    allowance_rows.push(allowance_row(1849, 1849, 2498, 50));
    allowance_rows.push(allowance_row(1849, 1849, 2498, 10));
    allowance_rows.push(allowance_row(740, 740, 1000, 50));
    allowance_rows.push(allowance_row(250, 250, 1000, 1000));
    allowance_rows.push(allowance_row(0, 0, 100, 1000));

    let output = format!(
        "{{\"shareExceeds\":[{}],\"concentrationStatus\":[{}],\"shareRoom\":[{}],\"concentrationAllowance\":[{}]}}",
        share_exceeds_rows.join(","),
        status_rows.join(","),
        room_rows.join(","),
        allowance_rows.join(",")
    );
    println!("{output}");
}
