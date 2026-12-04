# VA Freelance Hub — Rust / Lean 4 math handoff

**Read this first if you are a new agent resuming this work.** It is written so you can continue with minimal token burn: exact paths, exact commands, current MATH status, guardrails, and the single next step.

Last verified: **Friday 4 Dec 2026 (Asia/Manila)** on branch `feat/math-wave2-full-formal` (branched from `feat/math-wave1-foundation`; feature branch only — never `main`). Wave 1 results below (sections 3, 6) are from 27 Nov 2026 and still pass; Wave 2 results are in section 2b.

## 0. Guardrails (non-negotiable)

- NEVER push or merge to `main`.
- NEVER run `wrangler deploy`, NEVER touch Cloudflare Pages / Workers production, NEVER deploy GCP jobs.
- NEVER touch `/workspace/repos/va-freelance-hub` (stale checkout; its `origin` still points at Secure Source Manager).
- NEVER fetch, push, or recreate SSM (`*.sourcemanager.dev`). GitHub is canonical (`https://github.com/cyalcala/va-freelance-hub.git`). GitLab is the secondary mirror.
- NEVER open, read, cat, or inspect `sa-key.json` or `gcp.txt` anywhere on disk.
- NEVER touch `/workspace/video-tools/hypercore/src` or `cyalcala/hypercore`.
- NEVER use `sudo`. NEVER pipe `curl | sh`. Download installers, inspect, then run.
- Do not edit `apps/web`, `workers/freshness-cron`, or `packages/db` until a later, separately authorized slice. Wave 1 is additive.
- Commit and push only to `origin feat/math-wave1-foundation` after a verified milestone.

## 1. Workspace and toolchain paths

| What | Path |
| --- | --- |
| Fresh GitHub work clone | `/workspace/vfh-math-work` |
| Feature branch | `feat/math-wave1-foundation` (tracks work against `origin/main`; do not push `main`) |
| Isolated toolchain | `/workspace/vfh-toolchain` |
| Env helper | `source /workspace/vfh-toolchain/env.sh` |
| Rust crate | `/workspace/vfh-math-work/crates/vfh-math-core` |
| Lean 4 package | `/workspace/vfh-math-work/proofs/vfh-math-lean` |
| Cargo scratch (rebuildable) | `/workspace/vfh-toolchain/rust-scratch` (`CARGO_TARGET_DIR`) |
| Aeneas + pinned Charon | `/workspace/vfh-toolchain/aeneas` |
| Aeneas Lean + Mathlib dep | `/workspace/vfh-toolchain/aeneas/backends/lean` |
| Stale SSM checkout (DO NOT USE) | `/workspace/repos/va-freelance-hub` |

### Verified toolchain versions (this box)

After `source /workspace/vfh-toolchain/env.sh`:

- `rustup` 1.29.3 (`RUSTUP_HOME=/workspace/vfh-toolchain/rustup`, `CARGO_HOME=/workspace/vfh-toolchain/cargo`)
- `rustc` / `cargo` **1.100.0** (stable, 0ef1bc386, 2026-11-09) — default for `cargo test`
- `rustc +nightly-2026-11-25` **1.102.0-nightly** (739adecd4, 2026-11-24) — required by Charon; installed with `rustc-dev`, `llvm-tools`, `rust-src` (miri is **not** installed; Charon warns and falls back, which is fine)
- Targets: `x86_64-unknown-linux-gnu`, `wasm32-unknown-unknown` (stable and nightly)
- `wasm-bindgen` **0.2.130** (no `wasm-pack`; not needed until a Worker WASM slice)
- `elan` **4.4.0** (`ELAN_HOME=/workspace/vfh-toolchain/elan`)
- `lean` **4.36.0** (commit 611c117bfaf7b7ae1cfcf246ce6fba31e8f509e9)
- `lake` **5.0.0-src+611c117**
- `charon` **0.1.329 (`5a2a17bd531850a9134adfa285eb50e156cd6e06`)** — this is the **Aeneas-bundled** binary, which is the exact `charon-pin` for Aeneas `nightly-2026.11.27-0c19cd5`. Prefer it over `/workspace/vfh-toolchain/charon` (standalone `nightly-2026.11.26` is 4 commits behind the pin).
- `aeneas` **nightly-2026.11.27-0c19cd5**
- Mathlib: **v4.36.0**, rev `fc4f59e577feb1a4956671bc04ac18aaaf8cd842` (via Aeneas `lakefile.lean`; materialized under `proofs/vfh-math-lean/.lake/packages/mathlib`, gitignored)
- `bun` 1.4.4 (repo pins `bun@1.3.14`; 1.4.4 ran the baseline tests cleanly)
- Box disk after Mathlib cache: about **28G free** of 125G on `/workspace` (was 42G before the cache)

A leftover standalone Charon tarball also exists at `/workspace/vfh-toolchain/charon` (`nightly-2026.11.26`). Do not put it first on `PATH`.

## 2. MATH-00 … MATH-13 status ledger

| Card | Focus | Rust module | Aeneas / Lean | Verified status | Remaining work |
| --- | --- | --- | --- | --- | --- |
| MATH-00 | Shared types, version tags, clocks as explicit `now_ms` | `crates/vfh-math-core/src/types.rs` | `types.*` in `proofs/vfh-math-lean/VfhMathCore/{Types,Funs}.lean`; theorems `content_hash_version_tag_v1`, `content_hash_version_tag_v2`, `wave2_contract_version` | **VERIFIED** (cargo test + lake build) | Keep types narrow. TS façade / ISO-8601 mapping is not started. |
| MATH-01 | Allocation baseline (sweep bound, budget split) | `allocation.rs` | `ticks_to_sweep_spec`, `round_robin_share_spec` | **VERIFIED** Lean + Kani + Verus (`round_robin_conserves`) | Reward-driven allocation still needs measured rewards; not wired. |
| MATH-02 | Queue conservation, stability, bounded admission | `queue.rs` | `next_queue_depth_spec`, `queue_stability_stable_iff`, `bounded_admission_spec` | **VERIFIED** Lean + Kani + Verus | Live telemetry still unmeasured; not wired. |
| MATH-03 | Exact marginal coverage, gain/cost preference | `coverage.rs` | `prefers_wp`, `ratio_pref_transitive`, `prefers_transitive`, `prefers_irreflexive` (the `marginal_coverage` loop is proved in Verus, not Lean) | **VERIFIED** Lean + Kani + Verus | Greedy portfolio selection itself is not ported. |
| MATH-04 | Retry-After backoff, polling envelope | `polling.rs` | `retry_after_seconds_spec`, `next_eligible_progress`, `poll_interval_spec` | **VERIFIED** Lean + Kani + Verus + TLC (`FreshnessAndPrune`: `NoPollStorm`, `BackoffProgress`) | Not wired into `shadow-host-backoff.ts`. |
| MATH-05 | Exact Wilson publish floor | `qualification.rs` | `wilson_wp`, `math_cleared_total`, `decide_publish_small_sample`; Mathlib reals (`VfhMathWilson.lean`): `wilson_lower_ge_iff`, `wilson_integer_criterion`, `wilson_kernel_matches_real`, `math_cleared_iff_wilson` | **VERIFIED** Lean (integer kernel = real Wilson bound, z = 1.96, floor 0.2) + Kani + Verus (no `u128` overflow) | TS still uses floats; parity tests over >80k (s, n) pairs pass. |
| MATH-06 | ADR-006 lifecycle topology, collection authority | `lifecycle.rs` | `retired_is_absorbing`, `paused_exits_only_to_candidate_or_retired`, `active_entry_sources`, `operational_transition_total`, `may_collect_iff`, `needs_review_never_collected`, `paused_never_collected`, `opt_out_dominates`, `can_enter_shadow_iff` | **VERIFIED** Lean + Kani + TLC (`NoForbiddenPoll`) | `may_collect` is the guard that would stop the needs_review/paused poll storm; it is **not wired** into the Worker yet. |
| MATH-07 | Calendar validity, freshness window, retention | `calendar.rs`, `freshness.rs` | `is_valid_civil_date_iff`, `february_29_valid_iff`, `september_31_invalid`, `days_from_civil_spec`, `civilDays_succ_day`, `civilDays_month_boundary`, `civilDays_year_boundary`, `classify_posting_age_spec`, `within_window_antitone`, `stale_is_permanent`, `retention_cutoff_ms_spec`, `is_prunable_iff`, `retention_keeps_recent`, `is_prunable_monotone` | **VERIFIED** Lean + Kani + Verus (`days_in_month`) + TLC (`RetentionBounded`) | Not wired into `source-posting-date.ts` / `prune.ts`. |
| MATH-08 | Source/family concentration ceilings | `concentration.rs` | `share_room_wp`, `room_safe_maximal`, `room_safe_mono`, `concentration_allowance_safe`, `concentration_status_breach_iff` | **VERIFIED** Lean + Kani + Verus | Ceilings are the repo's 1/4 (source) and 2/5 (family), not 40%/70%. |
| MATH-09 | Identity / content-hash encoding | `crates/vfh-math-core/src/content_hash.rs` | translated in `Funs.lean`; Lean theorems `v2_prefix_bytes`, `write_u32be_spec`, `encode_v2_bytes_loop0_spec`, `encode_v2_bytes_loop1_spec`, `encode_v2_bytes_spec`, `encode_v2_bytes_ok_some`, `encode_v2_bytes_injective`, `encode_v2_bytes_injective_eq` | **VERIFIED** in Rust & Lean 4 (sorry-free, standard axioms `[propext, Classical.choice, Quot.sound]` only): v1 matches TypeScript cyrb53 fixtures (including the F-W2-2 alias); v2 length-prefixed encoding rejects the alias and is formally proved injective (`encode_v2_bytes_injective`); v2 display is `v2:` + 16 hex so stored v1 16-hex D1 rows are not blindly invalidated. | Do not migrate D1; keep v2 additive until a separately authorized slice. |
| MATH-10 | Change detection / processing mode | `crates/vfh-math-core/src/processing_mode.rs` | translated (`select_processing_mode`, `select_processing_mode_legacy`, `material_digests_changed`); Lean theorems `select_processing_mode_total`, `select_processing_mode_legacy_total`, `select_processing_mode_reuse_iff`, `select_processing_mode_legacy_reuse_iff`, `select_processing_mode_never_reuses_on_digest_change`, `select_processing_mode_bounded_replay_on_digest_change`, `select_processing_mode_legacy_vs_corrected_f_w2_1`, `select_processing_mode_opt_out` | **VERIFIED** in Rust & Lean 4 (sorry-free, standard axioms `[propext, Classical.choice, Quot.sound]` only): both selectors are total (no panic); exact `Reuse` iff characterizations proved; `select_processing_mode` never returns `Reuse` and returns `BoundedReplay` on any material digest change (`F-W2-1` impossible); explicit legacy-vs-corrected `F-W2-1` contrast theorem and opt-out dominance proved. | Do not change `scripts/lake/source-ranker.ts` until a shadow/parity slice is authorized. |
| MATH-11 | Jev cascade gate | `qualification.rs` | `decide_publish_opt_out`, `jev_cannot_veto_cleared`, `uncleared_low_confidence_never_publishes` | **VERIFIED** Lean + Kani | Provider I/O stays in TS. |
| MATH-12 | Attempt classes, failover clock | `health.rs` | `empty_and_rate_limited_are_not_failures`, `classify_empty_2xx`, `decide_failover_takeover_iff`, `decide_failover_monotone` | **VERIFIED** Lean + Kani + TLC (`LakePublish`: `Exclusive`, `FallbackFenced`, `HeartbeatBounded`, `LakeFresh`) | SPC charts not ported. |
| MATH-13 | Exact rational Amdahl bound | `amdahl.rs` | `amdahl_wp`, `amdahl_bounds` | **VERIFIED** Lean + Kani | Still no production profile; do not ship WASM until measured. |

### 2b. Wave 2 proof matrix (Friday 4 Dec 2026, Asia/Manila)

All commands after `source /workspace/vfh-toolchain/env.sh`; one wrapper runs every layer: `bash scripts/verify-math-all.sh`.

| Layer | Where | Command | Result |
| --- | --- | --- | --- |
| Rust tests | `crates/vfh-math-core` | `cargo test -p vfh-math-core` | **VERIFIED** 37 pass, 0 fail (includes TS float parity for Wilson and `shareRoom`) |
| Charon → Aeneas | `vfh_math_core.llbc` → `VfhMathCore/{Types,Funs}.lean` | `charon cargo --preset=aeneas`; `aeneas -backend lean -dest <scratch> ...` | **VERIFIED** exit 0; committed translation equals a fresh scratch translation |
| Lean 4 + Mathlib | `VfhMathTheorems.lean` (Wave 1), `VfhMathWave2.lean`, `VfhMathWilson.lean` | `lake build`; `bash scripts/lean-print-axioms.sh` | **VERIFIED** build OK; 87 public theorems, axioms ⊆ `[propext, Classical.choice, Quot.sound]`, no `sorry` |
| Kani | `src/kani_proofs.rs` (18 harnesses) | `cargo kani -p vfh-math-core` | **VERIFIED** see section 3b. Harnesses with two symbolic multiplicands are narrowed to `u8`/`u16`; full width is covered by Lean and Verus. |
| Verus | `proofs/vfh-verus/vfh_math_verus.rs` | `verus proofs/vfh-verus/vfh_math_verus.rs` | **VERIFIED** 32 verified, 0 errors |
| TLA+ / TLC | `specs/tla/FreshnessAndPrune.tla`, `specs/tla/LakePublish.tla` | `java -cp tla2tools.jar tlc2.TLC -config X.cfg X.tla` | **VERIFIED** "No error has been found" for both. Mutation checks (drop the `MayCollect` guard, drop backoff, drop the failover fence, tighten the gap bound) each make TLC report a violation, so the invariants are not vacuous. |

Limits, stated plainly:
- TLC models are finite: `FreshnessAndPrune` with one source, 6 ticks; `LakePublish` with 14 ticks, Stale = 3, Period = 2, RunMax = 1.
- `LakePublish` assumes the shared run lock is an atomic test-and-set and a run ends within its lease. That is the `acquireRunLock` design in `scrape.ts`; it is not proved here.
- Nothing is wired into Workers or D1. These are kernels and proofs beside the TypeScript.

As of `astra777.txt` on `main` (2026-10-27), **no MATH-01–13 card is certified accepted on the live site**. Wave 1 does not claim otherwise. It adds a proven-capable core beside TypeScript.

Recorded live-TS findings still true on `main` (see `docs/plans/MATH_WAVE2_CHARACTERIZATION.md`):

- **F-W2-1**: `selectProcessingMode` ignores material digest *changes*. Fixed only in the Rust `select_processing_mode` (cached snapshot argument).
- **F-W2-2**: `toContentHash("A", "B::C") == toContentHash("A::B", "C")`. Preserved as a v1 fixture; closed by v2 length-prefix encoding.

## 3. One-line verification commands and latest results

Source the env first: `source /workspace/vfh-toolchain/env.sh`

Or run the wrapper: `/workspace/vfh-math-work/scripts/verify-math-wave1.sh` (does not regenerate Aeneas output in-place; that would overwrite `FunsExternal.lean`).

| Command | Latest verified result (27 Nov 2026, 7:36 PM Asia/Manila) |
| --- | --- |
| `cd /workspace/vfh-math-work && bun test --no-env-file --preload ./scripts/ci/test-environment.ts ./scripts/lake/math-wave2-characterization.test.ts` | **VERIFIED** — 28 pass, 0 fail, 245 expect() |
| `cd /workspace/vfh-math-work && bun test --no-env-file --preload ./scripts/ci/test-environment.ts ./apps/web/tests/adversarial-d1-binding-budget.test.ts ./apps/web/tests/native-direct-ingest-binding-budget.test.ts ./apps/web/tests/ai-subrequest-budget.test.ts ./apps/web/tests/directory-audit-budget.test.ts ./apps/web/tests/verify-links-budget.test.ts` | **VERIFIED** — 27 pass, 0 fail, 415 expect() |
| `cd /workspace/vfh-math-work/crates/vfh-math-core && cargo test` | **VERIFIED** — 15 pass, 0 fail |
| `cd /workspace/vfh-math-work/crates/vfh-math-core && charon cargo --preset=aeneas` | **VERIFIED** — exit 0, writes `vfh_math_core.llbc`. Warns that miri is missing; ignore. |
| `aeneas -backend lean -dest /tmp/vfh-lean-regen -namespace VfhMathCore -use-lean-modules false -split-files crates/vfh-math-core/vfh_math_core.llbc` | **VERIFIED** — exit 0, no translation errors (after Aeneas-friendly Rust: no `Debug` in the lib, unrolled hex writer, no em-dash in reason strings, unknown-version flags computed while pushing mismatches). Copy `Types.lean` / `Funs.lean` / template into `proofs/vfh-math-lean/VfhMathCore/`; **do not overwrite** the hand-filled `FunsExternal.lean`. |
| `cd /workspace/vfh-math-work/proofs/vfh-math-lean && lake build` | **VERIFIED** — exit 0, “Build completed successfully (3622 jobs)”. Mathlib cache already downloaded. Module-system warning on `VfhMathTheorems.lean` is non-fatal. |
| `rg -n '^\s*(sorry\|axiom)\b' proofs/vfh-math-lean/VfhMathTheorems.lean proofs/vfh-math-lean/VfhMathCore/FunsExternal.lean` | **VERIFIED** — none (hand-written Lean is sorry- and axiom-free). Generated `Funs.lean` / `Types.lean` should also be axiom-free; do not add `sorry`. |
| `cd /workspace/vfh-math-work/proofs/vfh-math-lean && printf 'import VfhMathTheorems\n#print axioms encode_v2_bytes_injective\n#print axioms encode_v2_bytes_injective_eq\n#print axioms select_processing_mode_total\n#print axioms select_processing_mode_legacy_total\n#print axioms select_processing_mode_reuse_iff\n#print axioms select_processing_mode_legacy_reuse_iff\n#print axioms select_processing_mode_never_reuses_on_digest_change\n#print axioms select_processing_mode_bounded_replay_on_digest_change\n#print axioms select_processing_mode_legacy_vs_corrected_f_w2_1\n#print axioms select_processing_mode_opt_out\n' | lake env lean --stdin` | **VERIFIED** — all depend only on `[propext, Classical.choice, Quot.sound]` (zero `sorryAx`, zero custom axioms). |
| `source /workspace/vfh-toolchain/env.sh && bash /workspace/vfh-math-work/scripts/verify-math-wave1.sh` | **VERIFIED** — exit 0 (`WAVE1 VERIFY OK`). Script `rg` globs updated to exclude Aeneas-generated `VfhMathCore/FunsExternal_Template.lean` and `.lake/**`. |

### 3b. Kani harness list (Wave 2)

`k01_ticks_to_sweep_is_exact_ceiling`, `k01_round_robin_shares_sum_to_budget`, `k02_queue_conservation`, `k03_marginal_coverage_matches_brute_force`, `k03_preference_is_strict_order`, `k04_backoff_and_cadence_envelope`, `k05_wilson_kernel_never_overflows`, `k11_publish_ladder_is_safe`, `k06_lifecycle_guards`, `k07_days_in_month_bounds`, `k07_days_from_civil_consecutive`, `k07_civil_to_epoch_ms_in_range`, `k07_freshness_and_prune`, `k08_share_room_is_exact_maximum`, `k08_allowance_respects_both_ceilings`, `k12_attempt_classes_and_failover`, `k13_amdahl_never_overflows`, `k13_amdahl_bounds_small`. All use the CaDiCaL solver.

## 4. Architecture in one paragraph

TypeScript on `main` stays the live implementation. `vfh-math-core` is a zero-I/O, `#![forbid(unsafe_code)]`, no-dependency Rust crate that (a) parity-tests the live v1 hash and legacy mode selector and (b) introduces the v2 hash encoding and the digest-aware mode selector. Charon translates the crate to LLBC; Aeneas translates LLBC to Lean 4; `lake build` type-checks the model against the Aeneas standard library and Mathlib v4.36.0. Nothing is wired into Workers or D1 yet. Details: `docs/plans/MATH_WAVE1_RUST_LEAN_SPEC.md`.

## 5. Exact next concrete step

Wave 2 (MATH-00..MATH-13) is verified on `feat/math-wave2-full-formal` (section 2b). The next step is a separately authorized wiring slice: call `may_collect` and `next_eligible_ms` from the freshness Worker behind a flag, after a shadow-parity run.

Wave 1 (`MATH-00`, `MATH-09` / `F-W2-2`, and `MATH-10` / `F-W2-1`) is completely verified in Rust and Lean 4 (sorry-free, standard axioms only) in `proofs/vfh-math-lean/VfhMathTheorems.lean`.

Next concrete steps (stay additive on `feat/math-wave1-foundation`; do not touch `apps/web`, Workers, D1, or `main`):
1. **Wave 1b (`MATH-06` + `MATH-07`)**: port posting-date validation, freshness decay, and publication invariants into `crates/vfh-math-core` following the same pipeline (`cargo test` → `charon` → `aeneas` → `lake build`).
2. Or port `MATH-02` (`scripts/ci/queue-metrics.ts`) into `crates/vfh-math-core`.

## 6. Regeneration pitfalls

- Aeneas will turn a Unicode em dash (`—`) in a Rust string into invalid Lean escapes (`\226\128\148`). Keep reason strings ASCII.
- `#[derive(Debug)]` on lib types made Aeneas fail (`fmt` unimplemented). Use `#[cfg_attr(test, derive(Debug))]` only.
- Lean memory: one heavy `first | scalar_tac | simp_all ...` proof pushed `VfhMathWave2` past 9 GB and the OOM killer stopped `lake build`. Prefer explicit `*_spec` steps; the file now builds in about 15 s at about 3 GB.
- Do not `aeneas -dest proofs/vfh-math-lean` in place — it will drop files in the package root and can clobber `FunsExternal.lean`. Translate to a scratch dir, then copy `Types.lean` and `Funs.lean` into `VfhMathCore/`.
- `FunsExternal.lean` fills three Rust-std holes (`Option::eq`, `str::is_empty`, `str::eq`) with Aeneas.Std models. Re-fill from `FunsExternal_Template.lean` if the template gains new holes.
- Charon's exact pin is the Aeneas-bundled binary. `env.sh` already puts `/workspace/vfh-toolchain/aeneas` first on `PATH`.
- Local clone used `--filter=blob:none`; Git will fetch blobs on demand. Remote is GitHub, not SSM.

## 7. Ops fixes shipped 2026-12-04 (branch `fix/ops-poll-storm-prune-lakepublish`)

Plain TypeScript fixes; no Rust wiring and no D1 migrations.

1. **"Poll storm" was a skip-log storm.** `needs_review`/`paused`/`deprecated` sources are never fetched (policy gates in `scrape.ts` skip them before any HTTP), but every scrape tick wrote one skipped, zero-count `source_fetch_events` row per source (about 17k rows/day plus 4 index entries each). `apps/web/src/lib/fetch-event-policy.ts` now records a dormant policy skip only on the first tick of each UTC day (00:00 to 00:10 UTC). Real fetches, failures, yields and every skip of an `allowed` source are still recorded on every tick. `fetchEventLog.suppressedDormant` shows how many were dropped. The MATH-04 backoff (`poll_interval_ms`) was not needed because no network polling was happening. The 10-minute cron was left as is: the 15-minute freshness target on `main` still depends on it.
2. **Prune.** `/api/cron/prune` now deletes expired events in `LIMIT 1000` batches (at most 25 per run) using `apps/web/src/lib/event-retention.ts`. A retention failure keeps the archive result (HTTP 200, `eventRetention.ok=false` plus the D1 message, which the workflow raises as a warning). An archive failure returns 500 with `stage` and `detail`, so the next failure is diagnosable from the GHA log.
3. **Lake publish fallback.** Raw publication is fenced (`RAW_LAKE_PUBLICATION_FENCED` in `scripts/lake/sync-to-d1.ts`). `scripts/gha/raw-publication-fence-probe.ts` reads that flag first, and while it is closed the workflow skips the GCP gate and every write step, so the run exits green within about a minute. When the fence is reopened (code change), the old gate path comes back unchanged.
