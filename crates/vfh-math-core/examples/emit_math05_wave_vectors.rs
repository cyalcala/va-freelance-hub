//! Emit deterministic MATH-05 / F-W2-1 / F-W2-2 parity vectors for the
//! TypeScript ports. Zero dependencies.
//!
//! Run from crates/vfh-math-core:
//!   cargo run --example emit_math05_wave_vectors
//!
//! The supervisor writes the single JSON object to
//! packages/scraper/fixtures/math05-wave-vectors.json.

use vfh_math_core::content_hash::{content_hash_v1, content_hash_v2};
use vfh_math_core::processing_mode::material_digests_changed;
use vfh_math_core::qualification::{math_cleared, wilson_lower_at_least};
use vfh_math_core::types::MaterialDigests;

fn json_string(value: &str) -> String {
    let mut out = String::from("\"");
    for ch in value.chars() {
        match ch {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            c if (c as u32) < 0x20 => out.push_str(&format!("\\u{:04x}", c as u32)),
            c => out.push(c),
        }
    }
    out.push('"');
    out
}

fn digests_json(d: &MaterialDigests<'_>) -> String {
    let description = match d.description_hash {
        Some(value) => json_string(value),
        None => "null".to_string(),
    };
    format!(
        "{{\"fingerprint_hash\":{},\"content_hash\":{},\"policy_hash\":{},\"description_hash\":{}}}",
        json_string(d.fingerprint_hash),
        json_string(d.content_hash),
        json_string(d.policy_hash),
        description
    )
}

fn base_digests() -> MaterialDigests<'static> {
    MaterialDigests {
        fingerprint_hash: "fp-1",
        content_hash: "ch-1",
        policy_hash: "ph-1",
        description_hash: Some("dh-1"),
    }
}

fn main() {
    let mut wilson = Vec::new();
    for n in 1..=60u32 {
        for s in 0..=n {
            wilson.push(format!(
                "{{\"s\":{s},\"n\":{n},\"cleared\":{}}}",
                math_cleared(s, n)
            ));
        }
    }
    let big_ns = [100u32, 200, 400, 1000];
    for n in big_ns {
        let ss = [0, 1, n / 10, n / 5 - 1, n / 5, n / 5 + 1, n / 4, n / 2, n];
        for s in ss {
            wilson.push(format!(
                "{{\"s\":{s},\"n\":{n},\"cleared\":{}}}",
                math_cleared(s, n)
            ));
        }
    }

    let raw_inputs: &[(u32, u32, u16, u16, u16, u16)] = &[
        (1, 0, 1, 5, 2401, 625),
        (3, 2, 1, 5, 2401, 625),
        (5, 10, 5, 5, 2401, 625),
        (5, 10, 1, 0, 2401, 625),
        (5, 10, 1, 5, 2401, 0),
        (4_294_967_295, 4_294_967_295, 1, 5, 2401, 625),
        (0, 10, 0, 5, 2401, 625),
        (0, 10, 1, 5, 2401, 625),
        (5, 10, 1, 5, 2401, 625),
        (10, 10, 1, 5, 2401, 625),
        (99, 100, 1, 5, 2401, 625),
        (20, 100, 1, 5, 2401, 625),
        (1, 1, 1, 5, 2401, 625),
        (100, 1000, 1, 5, 2401, 625),
        (4_294_967_295, 1, 1, 5, 2401, 625),
    ];
    let mut wilson_raw = Vec::with_capacity(raw_inputs.len());
    for &(s, n, a, b, c, d) in raw_inputs {
        wilson_raw.push(format!(
            "{{\"s\":{s},\"n\":{n},\"a\":{a},\"b\":{b},\"c\":{c},\"d\":{d},\"cleared\":{}}}",
            wilson_lower_at_least(s, n, a, b, c, d)
        ));
    }

    let hash_pairs: &[(&str, &str)] = &[
        ("Virtual Assistant — Remote", "https://example.invalid/jobs/1"),
        ("A", "B::C"),
        ("A::B", "C"),
        ("", ""),
        ("ñandú 日本", "https://x.test/é"),
        ("emoji 🚀", "u"),
    ];
    let mut content_hash = Vec::with_capacity(hash_pairs.len());
    for &(title, url) in hash_pairs {
        let title_utf16: Vec<u16> = title.encode_utf16().collect();
        let url_utf16: Vec<u16> = url.encode_utf16().collect();
        let v1 = String::from_utf8(content_hash_v1(&title_utf16, &url_utf16).hex.to_vec())
            .expect("v1 hex is ASCII");
        let v2 = match content_hash_v2(title.as_bytes(), url.as_bytes()) {
            Some(hash) => {
                let mut out = [0u8; 19];
                let n = hash.display(&mut out);
                String::from_utf8(out[..n].to_vec()).expect("v2 display is ASCII")
            }
            None => "null".to_string(),
        };
        let v2_json = if v2 == "null" {
            "null".to_string()
        } else {
            json_string(&v2)
        };
        content_hash.push(format!(
            "{{\"title\":{},\"url\":{},\"v1\":{},\"v2\":{}}}",
            json_string(title),
            json_string(url),
            json_string(&v1),
            v2_json
        ));
    }

    let mut cases: Vec<(MaterialDigests, MaterialDigests)> = Vec::new();
    cases.push((base_digests(), base_digests()));
    cases.push((
        MaterialDigests { fingerprint_hash: "fp-2", ..base_digests() },
        base_digests(),
    ));
    cases.push((
        MaterialDigests { content_hash: "ch-2", ..base_digests() },
        base_digests(),
    ));
    cases.push((
        MaterialDigests { policy_hash: "ph-2", ..base_digests() },
        base_digests(),
    ));
    cases.push((
        MaterialDigests { description_hash: Some("dh-2"), ..base_digests() },
        base_digests(),
    ));
    cases.push((
        MaterialDigests { description_hash: None, ..base_digests() },
        base_digests(),
    ));
    cases.push((
        base_digests(),
        MaterialDigests { description_hash: None, ..base_digests() },
    ));
    cases.push((
        MaterialDigests { description_hash: None, ..base_digests() },
        MaterialDigests { description_hash: None, ..base_digests() },
    ));
    cases.push((
        MaterialDigests {
            fingerprint_hash: "fp-2",
            content_hash: "ch-2",
            policy_hash: "ph-2",
            description_hash: Some("dh-2"),
        },
        base_digests(),
    ));
    cases.push((
        MaterialDigests {
            fingerprint_hash: "",
            content_hash: "ch-1",
            policy_hash: "ph-1",
            description_hash: None,
        },
        MaterialDigests {
            fingerprint_hash: "",
            content_hash: "ch-1",
            policy_hash: "ph-1",
            description_hash: None,
        },
    ));
    cases.push((
        MaterialDigests {
            fingerprint_hash: "",
            content_hash: "ch-1",
            policy_hash: "ph-1",
            description_hash: None,
        },
        MaterialDigests {
            fingerprint_hash: "fp-1",
            content_hash: "ch-1",
            policy_hash: "ph-1",
            description_hash: None,
        },
    ));

    let mut digests_changed = Vec::with_capacity(cases.len());
    for (current, cached) in cases {
        digests_changed.push(format!(
            "{{\"current\":{},\"cached\":{},\"changed\":{}}}",
            digests_json(&current),
            digests_json(&cached),
            material_digests_changed(current, cached)
        ));
    }

    println!(
        "{{\"wilson\":[{}],\"wilsonRaw\":[{}],\"contentHash\":[{}],\"digestsChanged\":[{}]}}",
        wilson.join(","),
        wilson_raw.join(","),
        content_hash.join(","),
        digests_changed.join(",")
    );
}
