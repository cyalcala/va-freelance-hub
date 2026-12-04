# SSAE-CED Shadow / Mode Flag Inventory — 2026-12-04

> **Orchestrator review (2026-12-04 15:55 PHT):** OpenCode (iceman-free) drafted this. I spot-checked the citations and they match:
> - `scrape.ts:2274`, `math04-polling.ts:105`, `sync-to-d1.ts:207`, `scrape.ts:2782`
> - `scrape.ts:230`, `:359`, `:1243`
>
> Nothing was flipped. This file lists what would have to be set; it is not a recommendation to flip anything. Flags stay off until shadow logs show 24 h of parity.


- **Worktree / branch**: `/workspace/vfh-wt-flags`, `docs/ssae-flags-cost-model`
- **Scope**: every feature/shadow/mode flag related to `MATH-*` or `SSAE-*` found in `packages/scraper`, `apps/web`, `scripts`, `wrangler*.toml`/`wrangler.jsonc`, and `.github/workflows`.
- **Method**: read-only `rg`/file inspection. No live environment read, no secret touched, no network call, no flag flipped.
- **Output discipline**: inventory only; no recommendation to flip anything. Any future change requires its own bounded decision, parity evidence, and rollback note.

## 1. MATH-* / SSAE-* flag inventory

| # | Flag | Where read (file:line) | Allowed values | Default when unset (quote the code) | What "shadow" vs "on" changes | Where set in config/workflows (file:line or "not set anywhere") | Evidence of shadow parity logs (file path or "none found") |
|---|---|---|---|---|---|---|---|
| 1 | `MATH04_BACKOFF_MODE` | Read: `apps/web/src/pages/api/cron/scrape.ts:2274`. Parser/type: `packages/scraper/math04-polling.ts:102,105`. Type used: `apps/web/src/pages/api/cron/scrape.ts:27,1722`. | `"off" \| "shadow"`; any other token normalizes to `"off"` (`packages/scraper/math04-polling.ts:105`). | `return String(raw).trim().toLowerCase() === "shadow" ? "shadow" : "off";` (`packages/scraper/math04-polling.ts:105-106`) | `off`: production cadence-guard/backoff decisions only; `math04Shadow` stays empty (`apps/web/src/pages/api/cron/scrape.ts:1700` context, plan path). `shadow`: `planCadenceGroupTurns` computes MATH-04 comparison entries; scrape logs them at `console.log("[math04-shadow]", JSON.stringify(cadencePlan.math04Shadow));` (`apps/web/src/pages/api/cron/scrape.ts:2276-2278`). Shadow does **not** change fetch behavior/deferred/backoff decisions (tests assert parity: `apps/web/tests/math04-shadow.test.ts:67-80`). | **Not set anywhere in repo.** No match in `apps/web/wrangler.jsonc`, `workers/freshness-cron/wrangler.toml`, `apps/web-nextjs-backup/wrangler.legacy.toml`, `.github/workflows/*`, `docs/ACCEPTED_PARAMETERS.yaml`, or scripts. Would require external Cloudflare Pages env/secret. | Log: `apps/web/src/pages/api/cron/scrape.ts:2277`. Tests: `apps/web/tests/math04-shadow.test.ts:9,25,36,51,67`; `packages/scraper/shadow-host-hold-parity.test.ts:23-26`; `packages/scraper/math04-polling.test.ts:267-276`. |
| 2 | `MATH05_WILSON_MODE` | Read: `scripts/lake/sync-to-d1.ts:207`. Parser/type: `packages/scraper/math05-wilson.ts:14,60-65`. Consumed by policy: `scripts/lake/auto-publish-policy.ts:11,37,` and decision path in same module. | `"off" \| "shadow" \| "exact"`; only exact trimmed lower-case `exact`/`shadow` enable non-off (`packages/scraper/math05-wilson.ts:60-65`). | `const value = String(raw).trim().toLowerCase(); if (value === "exact") return "exact"; if (value === "shadow") return "shadow"; return "off";` (`packages/scraper/math05-wilson.ts:61-64`) | `off`: legacy/float Wilson behavior per `decideAutoPublish` default `wilsonMode ?? "off"` (`scripts/lake/auto-publish-policy.ts`, input type line 37). `shadow`: computes exact Wilson clearance and logs disagreement only: `[math05-shadow] ... float=... exact=...` when float/exact differ (`scripts/lake/sync-to-d1.ts:209-216`); decision still uses existing float-based path unless mode is `exact` (per `decideAutoPublish` contract). `exact`: uses exact BigInt Wilson clearance (`mathClearedExact`, `packages/scraper/math05-wilson.ts:54-57`) in policy decision. | **Not set anywhere in repo.** No match in wrangler/config files, `.github/workflows/*`, `docs/ACCEPTED_PARAMETERS.yaml`, or env templates in repo scope. Would require external env for GCP/lake sync process. | Shadow parity log: `scripts/lake/sync-to-d1.ts:213` (`[math05-shadow]`). Tests: `packages/scraper/math05-wilson.test.ts:126-138`; policy/type refs `scripts/lake/auto-publish-policy.ts:11,37`. |
| 3 | `MATH08_CONCENTRATION_MODE` | Read: `apps/web/src/pages/api/cron/scrape.ts:2782`. Parser/type: `packages/scraper/math08-concentration.ts:16,85-91`. Applied via: `apps/web/src/lib/net-new-concentration.ts:31-90`. | `"off" \| "shadow" \| "enforce"`; only exact trimmed lower-case `shadow`/`enforce` enable non-off (`packages/scraper/math08-concentration.ts:85-91`). | `if (typeof raw !== "string") return "off"; const normalized = raw.trim().toLowerCase(); if (normalized === "shadow") return "shadow"; if (normalized === "enforce") return "enforce"; return "off";` (`packages/scraper/math08-concentration.ts:85-90`) | `off`: returns intake unchanged, no report work (`apps/web/src/lib/net-new-concentration.ts:33-35`). `shadow`: computes concentration report/logs `[math08-concentration]` with mode/activeTotal/report (`apps/web/src/pages/api/cron/scrape.ts:2795-2798`), but returns original selected/deferred (`net-new-concentration.ts:78-80`). `enforce`: admits first `allowed` items per source in selection order, prepends non-admitted to deferred (`net-new-concentration.ts:82-89`; `apps/web/src/pages/api/cron/scrape.ts:2799-2801`). Failure is fail-open to unchanged intake with warning (`scrape.ts:2802-2804`). | **Not set anywhere in repo.** No match in `apps/web/wrangler.jsonc`, `workers/freshness-cron/wrangler.toml`, legacy wrangler, `.github/workflows/*`, `docs/ACCEPTED_PARAMETERS.yaml`. Would require external Cloudflare Pages env/secret. | Log: `apps/web/src/pages/api/cron/scrape.ts:2797` (`[math08-concentration]`), warning `scrape.ts:2803`. Tests: `packages/scraper/math08-concentration.test.ts:124-137`; application logic `apps/web/src/lib/net-new-concentration.ts:31-90`. |

## 2. MATH-* modules without a mode/shadow/enabled flag

Searched `packages/scraper`, `apps/web`, `scripts`, wrangler files, `.github/workflows` for `MATH*MODE/SHADOW/ENABLED/FLAG` env reads. No env flag found for other MATH modules present in repo, including:

| Module | Evidence | Flag |
|---|---|---|
| `MATH-09` content hash | `packages/scraper/math09-content-hash.ts`, `packages/scraper/math09-content-hash.test.ts` | none found |
| Other `MATH-*` cards referenced in docs/scripts/tests | e.g. `scripts/lake/temporal-holdout-eval.ts` references MATH-01/05/13 in comments; no env flag | none found |

## 3. SSAE-* flag status

No `SSAE-*` env/feature/shadow/mode/enabled flag was found in `packages/scraper`, `apps/web`, `scripts`, wrangler config files, or `.github/workflows` (code/config search; docs contain SSAE references only).

**SSAE cards with NO flag (explicit):** `SSAE-00` through `SSAE-15` have **no feature/shadow/mode/enabled flag** in the inspected code/config scope. Evidence: SSAE card register exists in `docs/plans/SPARSE_SOURCE_ATTENTION_IMPLEMENTATION_PLAN.md:15,221-329` (SSAE-00..15 bounded supporting cards), while code/config search returned no `SSAE*MODE/SHADOW/ENABLED/FLAG` env reads.

## 4. Config/workflow files inspected for flag setting

| File | MATH/SSAE flag set? | Evidence |
|---|---|---|
| `apps/web/wrangler.jsonc` | none | read; no MATH/SSAE env vars (`apps/web/wrangler.jsonc:1-26`) |
| `workers/freshness-cron/wrangler.toml` | none | read; only `SCRAPE_URL`, `SHADOW_DISPATCH_URL` vars (`workers/freshness-cron/wrangler.toml:17-20`) |
| `apps/web-nextjs-backup/wrangler.legacy.toml` | none (legacy quarantine) | read; no MATH/SSAE vars (`apps/web-nextjs-backup/wrangler.legacy.toml:1-18`) |
| `.github/workflows/*.yml` | none for MATH/SSAE | `rg` found `PRUNE_MODE` in `gha-prune-pulse.yml` (unrelated) and shadow-dispatch naming, but no MATH/SSAE env flags. |
| `docs/ACCEPTED_PARAMETERS.yaml` | none | read; no MATH/SSAE mode flags (`docs/ACCEPTED_PARAMETERS.yaml:1-90`) |

## 5. What would have to be set (inventory only, no flip recommendation)

| Flag | Required value for non-default behavior | Where it would need to be set | Behavior gate |
|---|---|---|---|
| `MATH04_BACKOFF_MODE` | `shadow` | Cloudflare Pages/runtime env for `apps/web` scrape route (`env?.MATH04_BACKOFF_MODE`, `scrape.ts:2274`) | Comparison logged only; no fetch behavior change. |
| `MATH05_WILSON_MODE` | `shadow` or `exact` | Environment for `scripts/lake/sync-to-d1.ts` process (`process.env.MATH05_WILSON_MODE`, `sync-to-d1.ts:207`) | `shadow` logs float/exact disagreement; `exact` uses exact Wilson clearance in auto-publish decision. |
| `MATH08_CONCENTRATION_MODE` | `shadow` or `enforce` | Cloudflare Pages/runtime env for `apps/web` scrape route (`env?.MATH08_CONCENTRATION_MODE`, `scrape.ts:2782`) | `shadow` reports only; `enforce` defers over-capacity net-new intake. |
