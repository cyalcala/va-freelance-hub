# SSAE Wilson Usage Audit — 2026-12-04

> **Orchestrator review (2026-12-04 16:35 PHT). This correction supersedes the per-site "APPROPRIATE" verdicts below.**
> OpenCode (flint-40b-free) drafted this audit. The estimator code is correct: Wilson is implemented exactly as specified, n = 0 is handled, and z = 1.96. The *statistical* verdict for the production sites is **QUESTIONABLE**, not APPROPRIATE, for three reasons.
>
> 1. Trials are lifetime per-source job counters (`totalJobs`). Jobs from one source share an employer, a posting template and a feed run, so they are clustered rather than independent Bernoulli draws with one stable p. Overdispersion makes the Wilson interval too narrow; the effective n is roughly n / design-effect.
> 2. The numerator is clamped with `min(qualifiedReady, totalJobs)`. That shows the two counters are not guaranteed to come from the same trials. A valid binomial needs successes ⊆ trials by construction.
> 3. Lifetime aggregates mix eras: parser, policy and taxonomy versions changed over time, so p is not stationary.
>
> **Engineering call.** Keep Wilson as a *conservative ordering floor and publish heuristic*. That use stays deterministic and is already proved (Rust `qualification.rs`, Lean `VfhMathWilson`). Do **not** report it as a 95% confidence statement about a source's quality.
>
> If a calibrated statement is ever needed, use a version-windowed count (the same versions as the SSAE-07 cache validity) with trials = distinct canonical jobs, and either a cluster-robust design effect or a beta-binomial. MATH05_WILSON_MODE stays off. Nothing in this PR changes code.
>
> **Admission vs publication gap.** The cited admission gate uses the point estimate while publication uses the Wilson lower bound (`admission-publication-gap.ts:138,168`). That makes admission more permissive than publication. This is a real inconsistency; it is recorded here and not changed.

Scope: every use of a Wilson score / lower bound found by `rg -i wilson` across
`packages`, `apps`, `scripts`, `crates`, `proofs`.

Read-only audit. No source, test, build, deploy or network action was taken.

## 1. Estimator implementations

### 1.1 `packages/scraper/math05-wilson.ts` — `wilsonLowerAtLeast` / `mathClearedExact` (packages/scraper/math05-wilson.ts:21-57, floor check at :54-57)

- Proportion bounded: success proportion `s / n` with `s = min(qualified, total)` and
  `n = total`; publish floor `a / b = 1 / 5`.
- Quote (`packages/scraper/math05-wilson.ts:54-57`):

```ts
export function mathClearedExact(qualified: number, total: number): boolean {
  const s = qualified <= total ? qualified : total;
  return wilsonLowerAtLeast(s, total, PUBLISH_FLOOR_NUM, PUBLISH_FLOOR_DEN, WILSON_Z_SQ_NUM, WILSON_Z_SQ_DEN);
}
```

- Constants (`packages/scraper/math05-wilson.ts:8-12`): `PUBLISH_FLOOR_NUM = 1`,
  `PUBLISH_FLOOR_DEN = 5`; `WILSON_Z_SQ_NUM = 2401`, `WILSON_Z_SQ_DEN = 625` → z = 1.96.
- Trials source: `n = total` (denominator). Zero/tiny handling: `n === 0` → false and
  `s > n` → false (`math05-wilson.ts:29`); invalid floor → false.
- Independence: Bernoulli success/failure over `n` trials.
- Verdict: **APPROPRIATE**.

### 1.2 `scripts/lake/auto-publish-policy.ts` — `wilsonLowerBound` (`scripts/lake/auto-publish-policy.ts:49-59`), `decideAutoPublish` (`scripts/lake/auto-publish-policy.ts:118-176`)

- Proportion bounded: `ph = successes / trials`; the decision bounds
  `min(qualifiedReady, totalJobs) / totalJobs`.
- Quote (`scripts/lake/auto-publish-policy.ts:122`):

```ts
const wilsonLower = totalJobs > 0 ? wilsonLowerBound(Math.min(qualifiedReady, totalJobs), totalJobs) : null;
```

- z / confidence: `WILSON_Z = 1.96` (`auto-publish-policy.ts:17`); publish floor
  `PUBLISH_PH_RATE_FLOOR = 0.2` (`:13`), reject floor `REJECT_PH_RATE_FLOOR = 0.05` (`:14`).
- Trials can be 0 or tiny: `wilsonLowerBound` returns null unless trials are positive
  integers with `successes <= trials` (`auto-publish-policy.ts:50`); `decideAutoPublish`
  also holds on `MIN_JOBS_FOR_RATE = 3` before any publish (`:130`).
- Independence: Bernoulli per job assumption; cohort-level proportion.
- Verdict: **APPROPRIATE**.

### 1.3 `scripts/ci/constitution-metrics.ts` — `wilsonInterval` (`scripts/ci/constitution-metrics.ts:96-107`), ceiling use (`scripts/ci/constitution-metrics.ts:174-186`)

- Proportion bounded: successes/trials over scored ground-truth dimensions
  (false-PH / false-remote). Interval returned as `[lower, upper]`; null when
  `total <= 0` (`:101`); clamped to `[0, 1]`.
- z / confidence: `z = 1.96` (`:99`). Ceilings: `FALSE_PH_RATE_MAX = 0.01` (:35),
  `FALSE_REMOTE_RATE_MAX = 0.005` (:36); `MIN_GROUND_TRUTH_SAMPLE = 50` (:37).
- Trials can be 0: null (unknown) when denominator is 0; measurement only.
- Independence: scored adjudication samples.
- Verdict: **APPROPRIATE** (measurement / ceiling demonstration).

### 1.4 `crates/vfh-math-core/src/qualification.rs` — `wilson_lower_at_least` (:31-44), `math_cleared` (:63-66), `decide_publish_action` (:75-106)

- Exact integer Wilson port; z via `z^2 = c/d = 2401/625` (z = 1.96); floor 1/5.
- Verdict: **APPROPRIATE**.

## 2. Wilson-gated production decision sites

| Site | Proportion bounded | Trials source | z | Zero/tiny handling | Independence | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| `scripts/lake/auto-publish-policy.ts:122` + `:138-146` (`decideAutoPublish`) | `min(qualifiedReady, totalJobs) / totalJobs` | `lake_ats_discovery` lifetime counters | 1.96 | null when `totalJobs <= 0`; `MIN_JOBS_FOR_RATE` floor | Bernoulli per job | APPROPRIATE |
| `scripts/lake/domain-ats-discovery.ts:261-266` (`mergeAdmissionDecision`) | `min(qualifiedReady, totalJobs) / totalJobs` | `TenantMetrics` | 1.96 | — | Bernoulli per job | APPROPRIATE |
| `scripts/lake/admission-publication-gap.ts:138,168` | `min(qualifiedReady, totalJobs) / totalJobs` | lake counters | 1.96 | — | Bernoulli per job | APPROPRIATE as the publication statistic; QUESTIONABLE as the admission statistic (point estimate at `AUTO_APPROVE_PH_RATE`) |
| `scripts/lake/auto-publish-cohort-adjacency.ts:176-178` | `min(qualifiedReady, totalJobs) / totalJobs` | lifetime counters | 1.96 | null + sample floor | Bernoulli per job | APPROPRIATE |
| `scripts/lake/jev-readjudication-plan.ts:177-187,234-237` | `min(qualifiedReady, totalJobs) / totalJobs` | lifetime counters | 1.96 | null | Bernoulli per job | APPROPRIATE |
| `scripts/lake/publish-hold-resolution.ts:133-138,474-478` | `min(qualifiedReady, totalJobs) / totalJobs` | normalized sample | 1.96 | null | Bernoulli per job | APPROPRIATE |
| `scripts/lake/sync-to-d1.ts:207-213` | float vs exact Wilson | decision object | 1.96 | — | — | APPROPRIATE |

## 3. Proofs, fixtures, tests

- Proofs: `proofs/vfh-math-lean/VfhMathWilson.lean`, `proofs/vfh-math-lean/VfhMathWave2.lean`,
  `proofs/vfh-math-lean/VfhMathCore/Funs.lean`, `proofs/vfh-verus/vfh_math_verus.rs`.
- Fixtures: `packages/scraper/fixtures/math05-wave-vectors.json` (s/n parity vectors).
- Tests: `packages/scraper/math05-wilson.test.ts`, `scripts/lake/auto-publish-policy.test.ts`,
  `scripts/lake/decision-field-sensitivity.test.ts`, `scripts/lake/held-tenant-readjudication.test.ts`,
  `scripts/lake/ssae-02-replay-coverage.test.ts`, `scripts/lake/v65-priority-cases.test.ts`,
  `scripts/lake/auto-publish-cohort-adjacency.test.ts`, `scripts/lake/jev-readjudication-plan.test.ts`,
  `scripts/lake/admission-publication-gap.test.ts`, `scripts/lake/publish-hold-resolution.test.ts`,
  `scripts/lake/lake.test.ts:224`, `scripts/lake/math05-wave-wiring.test.ts`,
  `scripts/ci/constitution-metrics.test.ts`, `scripts/diagnostics/publisher-outcome-classification.test.ts`,
  `packages/scraper/publication-authority-gaps.test.ts`, `crates/vfh-math-core/src/kani_proofs.rs:224-231`.

## 4. Cross-cutting Wilson-assumption findings

- Wilson assumes independent Bernoulli trials with a stable success probability `p`.
- Production trials are per-source lifetime aggregates (`job_count` / `qualified_ready`),
  not fresh independent draws; cluster/level aggregation and possible epoch mixing
  (backlog imports, reactivations, repeated sightings) weaken the independence claim.
- Trials of 0 or tiny are handled via null returns and the sample floor; small samples keep
  the gate in HOLD rather than PUBLISH.
