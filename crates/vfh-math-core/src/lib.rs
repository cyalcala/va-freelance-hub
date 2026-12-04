#![forbid(unsafe_code)]
//! Pure VA Freelance Hub math core (Wave 1 + Wave 2).
//!
//! - [`types`]: MATH-00 shared types and version tags
//! - [`allocation`]: MATH-01 deterministic allocation baseline (sweep bound, exact budget split)
//! - [`allocator`]: SSAE-10 deterministic constrained allocator kernel (advisory)
//! - [`queue`]: MATH-02 queue conservation, stability and bounded admission
//! - [`coverage`]: MATH-03 exact marginal coverage and exact gain/cost preference
//! - [`polling`]: MATH-04 Retry-After host backoff and bounded cadence envelope
//! - [`qualification`]: MATH-05 exact Wilson publish floor and MATH-11 Jev cascade gate
//! - [`lifecycle`]: MATH-06 ADR-006 transition topology and collection authority
//! - [`calendar`], [`freshness`]: MATH-07 exact calendar validity, freshness window, retention
//! - [`concentration`]: MATH-08 exact source/family share ceilings and headroom
//! - [`content_hash`]: MATH-09 content-hash input encodings (v1 legacy + v2 length-prefixed)
//! - [`processing_mode`]: MATH-10 processing-mode selector, including the F-W2-1 digest fix
//! - [`health`]: MATH-12 stage-aware attempt classes and failover clock rule
//! - [`amdahl`]: MATH-13 exact rational Amdahl bound
//!
//! This crate has zero I/O, zero `unsafe`, and no external dependencies so it can
//! be translated by Charon → Aeneas → Lean 4. It does not write D1, touch Workers,
//! or change stored `contentHash@v1` rows.

pub mod allocation;
pub mod allocator;
pub mod amdahl;
pub mod calendar;
pub mod concentration;
pub mod content_hash;
pub mod coverage;
pub mod freshness;
pub mod health;
pub mod lifecycle;
pub mod polling;
pub mod processing_mode;
pub mod qualification;
pub mod queue;
pub mod types;

#[cfg(kani)]
mod kani_proofs;

pub use content_hash::{
    content_hash_v1, content_hash_v2, encode_v1_utf16, encode_v2_bytes, hash_utf16, hash_bytes,
    ContentHash, CONTENT_HASH_SCHEME_V1, CONTENT_HASH_SCHEME_V2, V2_PREFIX,
};
pub use processing_mode::{
    material_digests_changed, select_processing_mode, select_processing_mode_legacy,
    ModeDecision, ModeInput, ProcessingMode,
};
pub use types::{
    ContentHashVersion, Dependency, MaterialDigests, VersionDeps, CONTENT_HASH_VERSION_V1,
    CONTENT_HASH_VERSION_V2, WAVE1_CONTRACT_VERSION, WAVE2_CONTRACT_VERSION,
};
