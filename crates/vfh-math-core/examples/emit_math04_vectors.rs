//! Emit deterministic MATH-04 parity vectors for the TypeScript port.
//!
//! Zero dependencies. Every input is a non-negative JS safe integer so the
//! generated JSON can be consumed directly by packages/scraper/math04-polling.
//!
//! Run from crates/vfh-math-core:
//!   cargo run --example emit_math04_vectors

use vfh_math_core::calendar::MAX_ISO_MS;
use vfh_math_core::polling::{next_eligible_ms, poll_interval_ms, retry_after_seconds_instant};

const JS_MAX_SAFE_INTEGER: u64 = 9_007_199_254_740_991;
const DAY: u64 = 86_400_000;

fn option_json(value: Option<u64>) -> String {
    match value {
        Some(n) => n.to_string(),
        None => "null".to_string(),
    }
}

fn assert_safe(value: u64) {
    assert!(
        value <= JS_MAX_SAFE_INTEGER,
        "vector input {value} exceeds JS_MAX_SAFE_INTEGER"
    );
}

fn main() {
    let retry_inputs: &[(u64, u64)] = &[
        (0, 0),
        (0, 1),
        (0, 1000),
        (1, 253_402_300_799),
        (1000, 0),
        (1000, 120),
        (1000, 86_400),
        (MAX_ISO_MS - 1000, 0),
        (MAX_ISO_MS - 1000, 1),
        (MAX_ISO_MS - 999, 1),
        (MAX_ISO_MS - 500, 0),
        (MAX_ISO_MS - 500, 1),
        (MAX_ISO_MS, 0),
        (MAX_ISO_MS, 1),
        (MAX_ISO_MS + 1, 0),
        (MAX_ISO_MS + 1, 1),
        (0, JS_MAX_SAFE_INTEGER),
    ];

    let next_inputs: &[(u64, Option<u64>)] = &[
        (0, None),
        (0, Some(0)),
        (0, Some(1)),
        (10, Some(50)),
        (10, Some(5)),
        (10, Some(10)),
        (10, None),
        (50, Some(0)),
        (MAX_ISO_MS - DAY, None),
        (MAX_ISO_MS - DAY, Some(MAX_ISO_MS)),
        (MAX_ISO_MS - DAY, Some(MAX_ISO_MS - 1)),
        (MAX_ISO_MS - 1, Some(MAX_ISO_MS)),
        (MAX_ISO_MS, None),
        (MAX_ISO_MS, Some(MAX_ISO_MS)),
        (MAX_ISO_MS, Some(MAX_ISO_MS - 1)),
        (MAX_ISO_MS, Some(MAX_ISO_MS + 1)),
        (MAX_ISO_MS + 1, None),
        (MAX_ISO_MS + 1, Some(MAX_ISO_MS + 2)),
    ];

    let poll_inputs: &[(u64, u64, u32)] = &[
        (600_000, 3_600_000, 0),
        (600_000, 3_600_000, 1),
        (600_000, 3_600_000, 2),
        (600_000, 3_600_000, 5),
        (600_000, 3_600_000, 9),
        (600_000, 3_600_000, 100),
        (600_000, 3_600_000, 4_294_967_295),
        (5, 3, 0),
        (5, 3, 1),
        (5, 3, 100),
        (3_600_000, 3_600_000, 0),
        (3_600_000, 3_600_000, 5),
        (0, 3_600_000, 0),
        (0, 3_600_000, 5),
        (0, 0, 0),
        (9_007_199_254_740_000, JS_MAX_SAFE_INTEGER, 100),
        (1, JS_MAX_SAFE_INTEGER, 4_294_967_295),
        (2, JS_MAX_SAFE_INTEGER, 4_294_967_295),
        (4_000_000_000, JS_MAX_SAFE_INTEGER, 4_294_967_295),
        (MAX_ISO_MS, 600_000, 5),
    ];

    let mut retry_vectors = Vec::with_capacity(retry_inputs.len());
    for &(received_ms, seconds) in retry_inputs {
        assert_safe(received_ms);
        assert_safe(seconds);
        retry_vectors.push(format!(
            "{{\"receivedMs\":{received_ms},\"seconds\":{seconds},\"expected\":{}}}",
            option_json(retry_after_seconds_instant(received_ms, seconds))
        ));
    }

    let mut next_vectors = Vec::with_capacity(next_inputs.len());
    for &(limited_ms, retry_at_ms) in next_inputs {
        assert_safe(limited_ms);
        if let Some(retry_at) = retry_at_ms {
            assert_safe(retry_at);
        }
        next_vectors.push(format!(
            "{{\"limitedMs\":{limited_ms},\"retryAtMs\":{},\"expected\":{}}}",
            match retry_at_ms {
                Some(value) => value.to_string(),
                None => "null".to_string(),
            },
            option_json(next_eligible_ms(limited_ms, retry_at_ms))
        ));
    }

    let mut poll_vectors = Vec::with_capacity(poll_inputs.len());
    for &(min_ms, max_ms, consecutive_empty) in poll_inputs {
        assert_safe(min_ms);
        assert_safe(max_ms);
        poll_vectors.push(format!(
            "{{\"minMs\":{min_ms},\"maxMs\":{max_ms},\"consecutiveEmpty\":{consecutive_empty},\"expected\":{}}}",
            poll_interval_ms(min_ms, max_ms, consecutive_empty)
        ));
    }

    println!(
        "{{\"retryAfterSecondsInstant\":[{}],\"nextEligibleMs\":[{}],\"pollIntervalMs\":[{}]}}",
        retry_vectors.join(","),
        next_vectors.join(","),
        poll_vectors.join(",")
    );
}
