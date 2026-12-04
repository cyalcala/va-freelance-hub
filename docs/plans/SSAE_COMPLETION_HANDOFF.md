# SSAE Completion Handoff

Status: derived from repository evidence at current HEAD. SSAE-00..15 remain
**PROPOSED** supporting cards under the sole Source Perpetuity queue; they are
not an executable queue. Accepted MATH remains **0/13** and certified daily flow
remains **UNKNOWN** (`docs/SYSTEM_SAVEPOINT.md:156`, `:246`). No SSAE card is
accepted, deployed, enforced or validated by this document.

Cell legend:

- **YES** — a concrete implementation/verification artifact exists at the cited
  path.
- **PARTIAL** — part of the deliverable exists, or a verification artifact exists
  but no recorded execution result was found in-repo. It is not evidence of a
  passing run.
- **NO** — no artifact found.
- **UNKNOWN** — required production evidence was not found. Deployed, Enforced
  and Validated are UNKNOWN for every card because no repo document records
  production evidence for any SSAE card.

The independent classification at
`docs/audits/INDEPENDENT_SYSTEMS_AUDIT_2026-10-10.md:262-281` agrees that the
SSAE modules are supporting pure modules/diagnostics, not demonstrated production
publisher integration. That audit predates some current files; this handoff uses
current code for Implemented/Verified and keeps runtime columns UNKNOWN.

## 0. Orchestrator review notes (2026-12-04)

Draft produced by OpenCode (deepseek-v4.1-flash-free) from the brief in
`/workspace/vfh-math-work-notes/briefs/m2-recon-state-matrix.md`; citations
spot-checked by the orchestrator (`source-ranker.ts:525`, `candidate-pool.ts:314`,
`processing-modes.ts:129`, `VfhMathWave2.lean` MATH-04 anchors,
`VfhMathTheorems.lean:1062`, `SYSTEM_SAVEPOINT.md:156`) and the "no production
importer" claim re-derived with `rg` (only module-to-module and test imports).

Correction: "no recorded run" in the Verified column means no *documented*
receipt. The cited test files do execute and pass in the monorepo suite: local
gate at `76f7080` (4,592 pass, 1 known box-only failure: native curl fixture) and
CI "Validate project-owned code" on every merge. Verified therefore means
*unit/characterization tests pass*; it never means production validation.



| Card | Title | Deps | Implemented | Verified | Integrated | Deployed | Enforced | Validated |
|---|---|---|---|---|---|---|---|---|
| SSAE-00 | Recover reality and profile end-to-end costs | parent source unit; MATH-13 + relevant MATH | PARTIAL — boundary/telemetry inventory only (`docs/audits/2026-10-04-SSAE-00-PROFILE-CONTRACT.md:143`); all runtime counts UNKNOWN (`:158`) | NO — no reproducible profile; runtime counts UNKNOWN (`:158`) | NO — documentation only | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-01 | Build an as-of-selection attention dataset | 00; MATH-01/05/09 | PARTIAL — schema/query manifest only (`docs/audits/2026-10-04-SSAE-01-ATTENTION-DATASET-CARD.md:60-68`); no dataset code | NO — no dataset; runtime counts UNKNOWN (`:60-68`) | NO | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-02 | Define compact source memory and dependency contract | 00/01; MATH-06/09/10 | PARTIAL — types only (`scripts/lake/source-ranker.ts:44`, `:55`, `:76`, `:84`); no storage/schema | PARTIAL — characterization fixtures (`scripts/lake/ssae-02-replay-coverage.test.ts:166`; `scripts/lake/decision-field-sensitivity.test.ts:61`); no recorded run | NO — no production importer | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-03 | Implement a pure read-only source ranker | 02; MATH-01/13 | YES — `scripts/lake/source-ranker.ts:525` `rankSources` | PARTIAL — `scripts/lake/source-ranker.test.ts:101`; no recorded run | NO — imported only by `temporal-holdout-eval.ts` and `shadow-decisions.ts`, neither production | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-04 | Evaluate historical temporal holdouts | 01/03; MATH-01/05/13 | YES — `scripts/lake/temporal-holdout-eval.ts:87`, `:108`, `:205`, `:257` | PARTIAL — `scripts/lake/temporal-holdout-eval.test.ts:86`; no recorded run | NO — library only | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-05 | Run shadow decisions without extra probes | 04 | YES — `scripts/lake/shadow-decisions.ts:111` `runShadowDecisionCycle` | PARTIAL — `scripts/lake/shadow-decisions.test.ts:23`; no recorded run | NO — advisory; no production importer | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-06 | Contract and evaluate a randomized permitted audit | 01 + 04/05 gaps; MATH-03/05/08 | YES — `scripts/lake/measurement-contracts.ts:106`; `scripts/lake/replay-latency-receipt.ts:230`; `scripts/lake/stage-latency.ts:55` | PARTIAL — `scripts/lake/measurement-contracts.test.ts:2`; `scripts/lake/replay-latency-receipt.test.ts:195`; `scripts/lake/stage-latency.test.ts:73`; no recorded run | NO — `stage-latency.ts` reaches only `publish-hold-resolution.ts`, itself test-imported only | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-07 | Implement exclusive processing modes and cache validity | 02 + caller audit from 00; MATH-06/10 | YES — `scripts/lake/processing-modes.ts:129`, `:254`, `:442` | PARTIAL — `scripts/lake/processing-modes.test.ts:2`; `scripts/lake/decision-field-sensitivity.test.ts:61`; no recorded run | NO — no production importer | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-08 | Maintain an incremental hierarchical candidate pool | 02/03; MATH-01/03/13 | YES — `scripts/lake/candidate-pool.ts:314`, `:414`, `:606`, `:754` | PARTIAL — `scripts/lake/candidate-pool.test.ts:2`; no recorded run | NO — no production importer | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-09 | Add field-sensitive job delta and exact bounded replay | 02/07; MATH-05/06/09/10 | YES — `scripts/lake/job-delta-replay.ts:229`, `:328`; `scripts/lake/observation-clocks.ts:39`, `:65` | PARTIAL — `scripts/lake/job-delta-replay.test.ts:109`, `:169`, `:207`; `scripts/lake/observation-clocks.test.ts:82`; no recorded run | NO — no production importer | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-10 | Build a deterministic constrained allocator | 03–09; MATH-02/06 | NO — no allocator module; only downstream `Enables: SSAE-10` comments (`scripts/lake/candidate-pool.ts:11`; `scripts/lake/shadow-decisions.ts:10`) | NO — no tests found | NO | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-11 | Optionally test uncertainty-aware exploration | 06/10; MATH-01/03/08 | NO — no exploration module found | NO — no tests found | NO | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-12 | Optionally add globally paced host-sharded GCP work | 00/07/10; MATH-02/04/08/13 | NO — no host-sharding module found | NO — no tests found | NO | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-13 | Measure and bound AI value of information | 01/02/09; MATH-05/06/11 | NO — no SSAE-13 measurement/bounding module; existing AI/Jev paths are adjacent and uncosted (`packages/scraper/jev-client.ts`) | NO — no SSAE-13 tests found | NO | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-14 | Run a bounded scheduling canary | accepted 00–10 | NO — no canary implementation found | NO — no tests found | NO | UNKNOWN | UNKNOWN | UNKNOWN |
| SSAE-15 | Decide graduation and prove independent recovery | 14 | NO — no graduation implementation found | NO — no tests found | NO | UNKNOWN | UNKNOWN | UNKNOWN |

Tally: Implemented YES 7, PARTIAL 3, NO 6. Verified PARTIAL 8, NO 8. Integrated
NO 16. Deployed/Enforced/Validated UNKNOWN 16 each.

## 2. Traceability matrix

### 2a. SSAE → MATH → implementation → tests → production evidence

Proof anchors are indexed in §2b.

| SSAE | MATH | Implementation | Tests | Production evidence | Proofs |
|---|---|---|---|---|---|
| 00 | 13 (telemetry gaps also 02/04/10/11/12) | profile audit only (`docs/audits/2026-10-04-SSAE-00-PROFILE-CONTRACT.md:143`) | none | NO EVIDENCE FOUND | §2b MATH-13 |
| 01 | 01/05/09 | schema/query manifest only (`docs/audits/2026-10-04-SSAE-01-ATTENTION-DATASET-CARD.md:60-68`) | none | NO EVIDENCE FOUND | §2b MATH-01/05/09 |
| 02 | 06/09/10 | `scripts/lake/source-ranker.ts:44`, `:55`, `:76`, `:84` | `scripts/lake/ssae-02-replay-coverage.test.ts:166`; `scripts/lake/decision-field-sensitivity.test.ts:61` | NO EVIDENCE FOUND | §2b MATH-06/09/10 |
| 03 | 01/13 | `scripts/lake/source-ranker.ts:525` | `scripts/lake/source-ranker.test.ts:101` | NO EVIDENCE FOUND | §2b MATH-01/13 |
| 04 | 01/05/13 | `scripts/lake/temporal-holdout-eval.ts:87`, `:108`, `:205`, `:257` | `scripts/lake/temporal-holdout-eval.test.ts:86` | NO EVIDENCE FOUND | §2b MATH-01/05/13 |
| 05 | 01/03 (via SSAE-04) | `scripts/lake/shadow-decisions.ts:111` | `scripts/lake/shadow-decisions.test.ts:23` | NO EVIDENCE FOUND | §2b MATH-01/03 |
| 06 | 03/05/08 | `scripts/lake/measurement-contracts.ts:106`; `scripts/lake/replay-latency-receipt.ts:230`; `scripts/lake/stage-latency.ts:55` | `scripts/lake/measurement-contracts.test.ts:2`; `scripts/lake/replay-latency-receipt.test.ts:195`; `scripts/lake/stage-latency.test.ts:73` | NO EVIDENCE FOUND | §2b MATH-03/05/08 |
| 07 | 06/10 | `scripts/lake/processing-modes.ts:129`, `:254`, `:442` | `scripts/lake/processing-modes.test.ts:2`; `scripts/lake/decision-field-sensitivity.test.ts:61` | NO EVIDENCE FOUND | §2b MATH-06/10 |
| 08 | 01/03/13 | `scripts/lake/candidate-pool.ts:314`, `:414`, `:606`, `:754` | `scripts/lake/candidate-pool.test.ts:2` | NO EVIDENCE FOUND | §2b MATH-01/03/13 |
| 09 | 05/06/09/10 | `scripts/lake/job-delta-replay.ts:229`, `:328`; `scripts/lake/observation-clocks.ts:39`, `:65` | `scripts/lake/job-delta-replay.test.ts:109`, `:169`, `:207`; `scripts/lake/observation-clocks.test.ts:82` | NO EVIDENCE FOUND | §2b MATH-05/06/09/10 |
| 10 | 02/06 (+01/03/05/08/13 via 03–09) | none found | none | NO EVIDENCE FOUND | §2b MATH-02/06 |
| 11 | 01/03/08 | none found | none | NO EVIDENCE FOUND | §2b MATH-01/03/08 |
| 12 | 02/04/08/13 | none found | none | NO EVIDENCE FOUND | §2b MATH-02/04/08/13 |
| 13 | 05/06/11 | none found; adjacent AI paths only (`packages/scraper/jev-client.ts`) | none | NO EVIDENCE FOUND | §2b MATH-05/06/11 |
| 14 | 01/02/06/08/13 (aggregate of accepted 00–10) | none found | none | NO EVIDENCE FOUND | §2b aggregate |
| 15 | 01/02/06/08/13 (aggregate) | none found | none | NO EVIDENCE FOUND | §2b aggregate |

Production-evidence note: no SSAE module is imported by a production entrypoint
(`run-lake-miner.ts`, `sync-to-d1.ts`, `reconcile-discovered-corpus.ts`,
`domain-ats-discovery.ts`, `ingest-to-lake.ts`, `auto-publish-policy.ts`). Import
review found only test imports and module-to-module imports; see
`docs/audits/INDEPENDENT_SYSTEMS_AUDIT_2026-10-10.md:281`.

### 2b. MATH → proof anchors

Formal artifacts live under `proofs/`, `specs/`, and `crates/`; there is no
`formal/` or `lean/` directory.

| MATH | Rust implementation | Lean | Kani | Verus / TLA+ |
|---|---|---|---|---|
| 01 allocation | `crates/vfh-math-core/src/allocation.rs:17`, `:31` | `proofs/vfh-math-lean/VfhMathWave2.lean:48` `ticks_to_sweep_spec`, `:63` `round_robin_share_spec` | `crates/vfh-math-core/src/kani_proofs.rs:75`, `:92` | `proofs/vfh-verus/vfh_math_verus.rs:95` `round_robin_conserves` |
| 02 queue | `crates/vfh-math-core/src/queue.rs:15`, `:36`, `:47` | `VfhMathWave2.lean:87` `next_queue_depth_spec`, `:99` `queue_stability_stable_iff`, `:105` `bounded_admission_spec` | `kani_proofs.rs:112` `k02_queue_conservation` | TLA+ concurrency: `specs/tla/LakePublish.tla:94` `Exclusive` |
| 03 coverage | `crates/vfh-math-core/src/coverage.rs:15`, `:35` | `VfhMathWave2.lean:515` `prefers_wp`, `:616` `ratio_pref_transitive` | `kani_proofs.rs:149`, `:178` | `vfh_math_verus.rs:29` `fresh_count_le` |
| 04 polling | `crates/vfh-math-core/src/polling.rs:18`, `:30`, `:48` | `VfhMathWave2.lean:455` `retry_after_seconds_spec`, `:470` `next_eligible_progress`, `:484` `poll_interval_spec` | `kani_proofs.rs:191` `k04_backoff_and_cadence_envelope` | `specs/tla/FreshnessAndPrune.tla:124` `NoPollStorm`, `:127` `BackoffProgress` |
| 05 qualification | `crates/vfh-math-core/src/qualification.rs:31`, `:63`, `:75` | `VfhMathWave2.lean:676` `wilson_wp`, `:702` `math_cleared_total`, `:714` `decide_publish_opt_out`; `VfhMathWilson.lean:218` `math_cleared_iff_wilson` | `kani_proofs.rs:216` `k05_wilson_kernel_never_overflows` | none found |
| 06 publication authority | `crates/vfh-math-core/src/lifecycle.rs:37`, `:63`; `processing_mode.rs:241` | `VfhMathTheorems.lean:945` `select_processing_mode_legacy_spec`, `:960` `select_processing_mode_spec`; `VfhMathWave2.lean:117` `retired_is_absorbing`, `:149` `may_collect_iff` | `kani_proofs.rs:251` `k06_lifecycle_guards` | `specs/tla/LakePublish.tla:94` `Exclusive`, `:97` `FallbackFenced`, `:101` `HeartbeatBounded`, `:102` `LakeFresh` |
| 07 inventory/freshness | `crates/vfh-math-core/src/calendar.rs:20`, `:55`; `freshness.rs:24`, `:45` | `VfhMathWave2.lean:252` `is_leap_year_wp`, `:364` `classify_posting_age_spec`, `:395` `retention_cutoff_ms_spec`, `:431` `is_prunable_iff` | `kani_proofs.rs:272`, `:281`, `:302`, `:311` | `specs/tla/FreshnessAndPrune.tla:131` `RetentionBounded` |
| 08 concentration | `crates/vfh-math-core/src/concentration.rs:46`, `:81` | `VfhMathWave2.lean:523` `share_room_wp`, `:549` `room_safe_maximal`, `:571` `concentration_allowance_safe`, `:658` `concentration_status_breach_iff` | `kani_proofs.rs:332`, `:357` | none found |
| 09 identity/content | `crates/vfh-math-core/src/content_hash.rs:241`, `:275`; `types.rs:40` | `VfhMathTheorems.lean:18` `v2_prefix_bytes`, `:452` `encode_v2_bytes_injective`, `:507` `encode_v2_bytes_injective_eq` | none found | none found |
| 10 changes/replay | `crates/vfh-math-core/src/processing_mode.rs:114`, `:241`; `types.rs:53` | `VfhMathTheorems.lean:752` `material_digests_changed_spec`, `:945` `select_processing_mode_legacy_spec`, `:960` `select_processing_mode_spec`, `:1062` `select_processing_mode_never_reuses_on_digest_change` | none found | none found |
| 11 AI value | adjacent AI path `packages/scraper/jev-client.ts`; no MATH-11 Rust module | none found | `kani_proofs.rs:231` `k11_publish_ladder_is_safe` is a publication-ladder harness, not an AI-value theorem | none found |
| 12 health/SPC | `crates/vfh-math-core/src/health.rs:25`, `:53` | `VfhMathWave2.lean:189` `empty_and_rate_limited_are_not_failures`, `:196` `classify_empty_2xx`, `:207` `decide_failover_takeover_iff` | `kani_proofs.rs:377` `k12_attempt_classes_and_failover` | `specs/tla/LakePublish.tla:101` `HeartbeatBounded` |
| 13 compute/Amdahl | `crates/vfh-math-core/src/amdahl.rs:17` | `VfhMathWave2.lean:767` `amdahl_wp`, `:784` `amdahl_bounds` | `kani_proofs.rs:402`, `:416` | none found |

## 3. Open gaps derived from the matrices

Each gap below is a direct consequence of NO/PARTIAL/UNKNOWN cells above; no
additional status is implied.

1. **No SSAE production integration (all cards).** Every Integrated cell is NO.
   SSAE-03..09 are pure modules or diagnostics; no production entrypoint imports
   them. Consequence: no SSAE behavior can affect real scheduling, fetching,
   publication or serving today.
2. **No deployment, enforcement or validation evidence (all cards).** Every
   Deployed/Enforced/Validated cell is UNKNOWN. No repo document records an
   exact-SHA deployment, enforced control, or validated production effect for any
   SSAE card (`docs/SYSTEM_SAVEPOINT.md:156`, `:246`).
3. **SSAE-00 runtime profile is missing.** Implemented is PARTIAL and Verified is
   NO; all runtime counts are UNKNOWN
   (`docs/audits/2026-10-04-SSAE-00-PROFILE-CONTRACT.md:158`). Consequence: no
   current selection/fetch/wait/parse/AI/DB/publication cost baseline exists.
4. **SSAE-01 dataset is missing.** Only a schema/query manifest exists; selection
   time features, mature labels, censoring and leakage checks are absent
   (`docs/audits/2026-10-04-SSAE-01-ATTENTION-DATASET-CARD.md:60-68`).
5. **SSAE-02 memory contract is types-only.** Version/digest types exist in
   `source-ranker.ts:44-84`, but no storage, fact ownership, retention or replay
   coverage is implemented or verified against real data.
6. **SSAE-03 ranker is unvalidated.** `rankSources` is implemented and has a test
   file, but there is no recorded run, no frozen parity result, and no calibrated
   reward/cost or production use.
7. **SSAE-04/05/06 evidence is LIMITED.** Holdout evaluator, shadow cycle and
   measurement contracts exist as code/tests, but there are no mature labels,
   representative cycles, populated instrumentation or valid sampling/join
   receipts (`docs/audits/2026-10-04-SSAE-04-TEMPORAL-HOLDOUTS.md:280`;
   `docs/audits/2026-10-04-SSAE-06-MEASUREMENT-CONTRACTS.md:3`).
8. **SSAE-07/09 runtime wiring is absent.** Mode selection, delta and replay
   contracts exist, but no runtime fetch integration, authority/TTL/version
   invalidation, governed public/cache execution or withdrawal propagation is
   demonstrated.
9. **SSAE-08 pool is unvalidated.** The two-tier pool exists and has a test file,
   but there are no real events, cold-tail/skew/staleness results, or measured
   maintenance cost.
10. **SSAE-10/11/12 are blocked.** No allocator, exploration or host-sharding
    module exists. Their stated prerequisites (03–09 evidence, MATH-02/06,
    cold-tail need, wait-time profiling) are not met.
11. **SSAE-13 AI value is unmeasured.** No ambiguity-class routing, independent
    adjudication, total-cost accounting or abstention comparison exists; existing
    AI/Jev paths are adjacent and uncosted.
12. **SSAE-14/15 cannot start.** No canary or graduation artifact exists; the
    accepted 00–10 evidence required by SSAE-14 is absent.
13. **Verification is file-presence only.** For SSAE-02..09, test files exist but
    no recorded passing run was found in the cited docs. The PARTIAL Verified
    cells must not be read as a green test result.
14. **Program status is unchanged.** SSAE-00..15 are PROPOSED supporting cards,
    not the source queue; accepted MATH is 0/13 and certified daily flow is
    UNKNOWN (`docs/SYSTEM_SAVEPOINT.md:156`, `:246`;
    `docs/architecture/CURRENT_STATE.md:133`).


## 4. Mission-2 progress log (SSAE-CED completion)

| Step | Result | Evidence |
|---|---|---|
| P1 recon + state matrix | This document (OpenCode draft, orchestrator-reviewed) | §0 |
| P2 Hunter Pulse UNKNOWN | Root cause: `recoverGateEligiblePending` and `reactivateFeedConfirmedJobs` proposed rows the gateway's post-write ownership read rejects (posting older than 30 days/future, no outbound URL, explicitly non-remote) → `POST_PERSISTENCE_FAILURE` → whole tick UNKNOWN. Fix: `isPublicationOwnershipCandidate` pre-filter (differential test against the real gateway, 17 vectors). | PR #336, merge `76f7080`, deploy run 47281972709 success; site 200, 2,580 jobs / 818 companies. Root cause is code-level; the exact stale rows were not observed (no D1 access from the box). |
| P3 MATH-04 policy | **Authoritative = production rule** `nextEligible = max(limited + max(24h, cadenceMin), RetryAfter)`. The proved `next_eligible_ms` (honours a Retry-After shorter than 24h) is *less* conservative and is retained as a lower bound. New Rust `host_hold_ms` + Lean `host_hold_spec`, `next_eligible_value`, `host_hold_dominates_next_eligible` + Kani harness extension. | branch `feat/math04-host-hold-authoritative` |

### MATH-04 decision record

- Evidence for the production rule: `MATHEMATICAL_IMPROVEMENT_PLAN.md` (MATH-04
  evidence 2026-09-27: residual 429s reset the 8-day qualification window;
  delivery `9295e8c`); `packages/scraper/shadow-dispatcher.ts` ("a later server
  Retry-After can only extend this hold, never shorten it"); RFC 9110 §10.2.3
  defines Retry-After as the minimum time to wait, so a longer hold is compliant.
- Safety relation (proved): for every input both functions accept,
  `next_eligible_ms ≤ host_hold_ms`, so `next_eligible_progress` and the TLA+
  `NoPollStorm`/`BackoffProgress` guarantees carry over to the stricter rule.
- No production behaviour changes. The existing proofs stay; the shadow
  comparison (`MATH04_BACKOFF_MODE`) should now compare against `host_hold_ms`.

### Exa reservoir audit (priority 10)

`docs/audits/2026-12-04-EXA-RESERVOIR-AUDIT.md` (OpenCode draft; orchestrator
spot-checked `MASTER_EXECUTION_PLAN.md:459`, `PH_REMOTE_SOURCE_PRIORITY_STRATEGY.md:61`,
`GRADUATED_SOURCES_VISIBILITY_MATHEMATICAL_STRATEGY.md:149-152`,
`human-intake.ts:20-21`, and re-ran the `git grep` showing Exa appears only in
Markdown). Result: **no Exa reservoir exists in committed evidence**; every
Exa-specific count is NOT IN REPO. Live numbers need bounded read-only Turso/D1
queries (listed in the audit, not executed: no credentials on the box).

### Update 2026-12-04 16:00 PHT: state changes since the matrix above

The §2a rows above are the 13:xx snapshot. These rows supersede them:

| Card / item | Implemented | Verified | Integrated | Flag | Evidence |
|---|---|---|---|---|---|
| SSAE-10 allocator | YES: `crates/vfh-math-core/src/allocator.rs`, `packages/scraper/ssae10-allocator.ts` | YES: Rust tests, Kani `k10` (n=3), Lean fold-model soundness, canonical-order uniqueness, 71 Rust→TS parity vectors, mutation checks | NO: no production caller | none (advisory) | PR #339 (bb93dfe), deploy 47292563008 success |
| F-W2-1 digest-aware callers (SSAE-07/03) | YES: `decideProcessingMode` and `rankSources` take optional cached digests | YES: targeted and seeded-property tests, mutation 5/2/2. The Lean theorem covers the Rust selector, not these TS callers. | SSAE scripts only; no production runtime caller | none (input absent → legacy) | PR #340 (9765f70), deploy success |
| MATH-02 queue/backpressure for SSAE-10 | YES: Lean `qstep`/`qrun`; TS `boundedAdmission`, `backlogStep`, `allocateEpoch` | YES: 7 new Lean theorems (AXIOMS OK 107), TS parity with `nextQueueDepth` | NO | none | PR #341 |
| Flag inventory | n/a | citations checked | n/a | MATH04/05/08 off by default and not set in the repo; no SSAE flag | `docs/audits/2026-12-04-SHADOW-FLAG-INVENTORY.md` |
| MATH-13 cost recon | inputs only | citations checked | n/a | n/a | `docs/audits/2026-12-04-MATH13-COST-MODEL-RECON.md`. Live allowances UNKNOWN (no credentials). |

**MATH-02 drain bound (proved over the model plus the extracted kernels).** With a per-epoch cap `c` and arrivals `a_t ≤ c − δ`, a backlog `Q` empties within ⌈Q/δ⌉ epochs (`qrun_drains`). If `a_t ≥ c`, the backlog never shrinks (`qstep_no_slack`). In that case MATH-02 reports UNSTABLE (ρ ≥ 1); the cap must not hide it.

**F-W2-1 review correction.** OpenCode's first version returned BOUNDED_REPLAY on a digest change even when the entity lacks replay coverage. It now returns FULL + HOLD_NEEDS_PERMITTED_ACQUISITION in that case, which mirrors step 1. The hard feasibility gate keeps the pre-existing semantics: replay over stored evidence precedes the acquisition gate, as in steps 1 and 3.

**Next commands.** Run the formal check in the main checkout:

```bash
cd /workspace/vfh-math-work
bash scripts/verify-math-all.sh   # expect AXIOMS OK 107, Kani 19/19, MATH VERIFY ALL OK
```

Run the project gate in any worktree:

```bash
REPO=<worktree> /workspace/vfh-math-work-notes/run-checks.sh <label>
```

In the gate, the `hunter-workflow-response` "native fixture … Bun binaries" failure is environmental on a fresh worktree: bun resolves through the pnpm shim path. CI passes.
