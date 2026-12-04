# Exa Reservoir Audit — 2026-12-04

Scope: committed repo evidence only. Read-only; no remote query, network call,
secret read, or production change was performed. Worktree
`/workspace/vfh-wt-exa`, branch `docs/exa-reservoir-audit`.

## Finding

No Exa reservoir exists in the committed repository. Exa is documented as a
discovery idea/aspiration, but there is no Exa producer script, API client,
environment key, table, fixture, data file, or committed result count.

Evidence command:

```bash
git grep -inE '\bexa\b|\bexa[_-]' -- . ':!*.lock' ':!bun.lock' ':!pnpm-lock.legacy.yaml'
```

Every hit is a Markdown document. Zero hits exist under `scripts/`, `packages/`,
`apps/`, `workers/`, `infra/`, `packages/db/migrations/`, data, or fixtures.

Exa is explicitly deferred, not implemented:
`docs/MASTER_EXECUTION_PLAN.md:459` (`DEFER | Exa/MCP discovery/status | no code
reuse`) and `docs/MASTER_EXECUTION_PLAN.md:643` (Exa-assisted discovery listed
outside current scope). The Global Miner prompt contains an Exa directive
(`docs/SOURCE_UNIVERSE_GLOBAL_MINER_MASTER_PROMPT.md:843-846,964`), but that is
instruction text, not an execution receipt.

## 1. Records, companies, domains, duplicates

| Metric | Exa-specific | Closest committed evidence (not Exa) |
| --- | --- | --- |
| Total reservoir records | NOT IN REPO | 108 owner-submitted labels: `docs/strategies/PH_REMOTE_SOURCE_PRIORITY_STRATEGY.md:61-73`. 488-company HRI batch is a document assertion only: `docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:115-117`. |
| Unique companies | NOT IN REPO | None. The 108 are explicitly "not 108 verified companies, tenants or harvestable sources": `docs/strategies/PH_REMOTE_SOURCE_PRIORITY_STRATEGY.md:61-65`. The 488 figure is not accompanied by a committed deduplicated list. |
| Unique sources/domains | NOT IN REPO | 138 ATS endpoints are asserted, but no endpoint/domain list is committed: `docs/strategies/GRADUATED_SOURCES_VISIBILITY_MATHEMATICAL_STRATEGY.md:149-152`. |
| Duplicates / detection | NOT IN REPO | No Exa dedup exists. Adjacent repo mechanisms are listed below. |

The 108 labels are an Exa-attributed owner submission, not an Exa run or Turso
capture: `docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:46-49`,
`docs/strategies/PH_REMOTE_SOURCE_PRIORITY_STRATEGY.md:90-95`,
`docs/DATA_LAKE_OPERATIONS.md:13-17`. The 72-result Exa audit mentioned in
`docs/strategies/SPARSE_SOURCE_ATTENTION_STRATEGY.md:30-32` is also not committed.

The 488 HRI corpus is from `remotejobs-ph.pages.dev/directory`, not Exa:
`docs/strategies/GRADUATED_SOURCES_VISIBILITY_MATHEMATICAL_STRATEGY.md:148-152`.
Its input file is referenced only as `tmp/vetted-companies-488.json`
(`scripts/lake/human-intake.ts:20-21`); no such file is committed (`tmp/` is absent
from the worktree).

Adjacent dedup mechanisms, for reference only:

- Intake batch ID is `batch_<date>_<content-hash prefix>` and the batch table is
  `UNIQUE(batch_id)`: `scripts/lake/human-intake.ts:227-229`,
  `scripts/lake/init-lake.ts:232-247`.
- Intake items are `UNIQUE(batch_id, item_index)`: `scripts/lake/init-lake.ts:251-274`.
- ATS discovery rows are `UNIQUE(ats_family, tenant_slug)`:
  `scripts/lake/init-lake.ts:140-158`.
- Candidate jobs dedup by `fingerprint_hash` or case-insensitive `source_url`,
  recording extra sightings: `scripts/lake/ingest-to-lake.ts:155-173`.
- `human-intake.ts` initializes `duplicateItems = 0` and writes it to the batch,
  but the inspected code does not increment it; it is not evidence of company-level
  dedup: `scripts/lake/human-intake.ts:242,330-333`.

## 2. Status breakdown

Requested labels map to the repo's own vocabularies as follows. No Exa row exists
for any status: all Exa counts are NOT IN REPO.

| Requested | Repo vocabulary | Source |
| --- | --- | --- |
| eligible (admission-eligible, not job eligibility) | `source_registry.compliance_state` = `allowed`/`conditional`, with `operational_state` = `shadow`/`canary`/`active`; discovery-side `lake_ats_discovery.review_status` = `auto_approved` | `packages/db/migrations/0036_registry_foundation.sql:63-79`; `scripts/lake/domain-ats-discovery.ts:12-17,1270-1272` |
| prohibited | `compliance_state` = `blocked`/`deprecated`; discovery-side `review_status` = `auto_rejected` | same lines above |
| dormant | `operational_state` = `candidate`/`paused`/`retired` (new identities are dormant); discovery-side `review_status` = `discovered` (unvalidated claim, not probed) | `packages/db/migrations/0039_canary_transition_plane.sql:23-30`; `scripts/lake/import-source-registry.ts:8-14,230` |
| unreviewed | `compliance_state` = `needs_review`; intake item `status` = `captured`, `prospecting_status` = `pending`; discovery-side default `review_status` = `shadow_monitor` | `packages/db/migrations/0036_registry_foundation.sql:63`; `scripts/lake/init-lake.ts:150,267-268` |

Other status lanes: `lake_candidate_jobs.status` =
`RAW`/`QUALIFIED_READY`/`AMBIGUOUS`/`EXCLUDED`/`SYNCED_TO_D1`
(`docs/DATA_LAKE_OPERATIONS.md:36`). Intake prospecting values observed in code:
`pending`, `direct_careers_cataloged`, `active_board_enrolled`,
`job_board_cataloged`, `ats_discovered` (`scripts/lake/process-intake.ts:246-306`).

Documented non-Exa breakdowns, not current measurements:

- 108 labels: P0 29, P1 22, P1-AI 13, P2 33, Marketplace 11
  (`docs/strategies/PH_REMOTE_SOURCE_PRIORITY_STRATEGY.md:67-73`).
- 488 HRI companies: Priority 1 313 (Australian/dayshift 22, Global VA 230, Job
  Boards 61); Priority 2 175 (BPO 31, Tech 138, E-commerce 6), as asserted in
  `docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:115-117`.

## 3. First-party ATS / careers endpoints

Exa-specific: NOT IN REPO. No Exa-derived endpoint list is committed.

Closest committed evidence is the non-Exa HRI-03 cohort, asserted in docs:

- 138 active ATS endpoints discovered/enrolled in `lake_ats_discovery`:
  `docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:117`.
- Families: Greenhouse 91, Ashby 27, Lever 13, Breezy 7, Workable 2:
  `docs/strategies/GRADUATED_SOURCES_VISIBILITY_MATHEMATICAL_STRATEGY.md:149-152`.
- 58 candidate job boards cataloged; 3 active production scrapers matched:
  `docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:117`.
- Code can probe Breezy, Greenhouse, Workable, Lever, Ashby:
  `scripts/lake/domain-ats-discovery.ts:108-201`. Direct careers pages without a
  supported ATS are cataloged, not admitted (`scripts/lake/process-intake.ts:246-247`).

These counts are dated document claims, not re-measured here, and no committed
endpoint identity list backs them.

## 4. Conversion to admitted sources and published jobs

Exa-specific conversion evidence: NOT IN REPO.

Adjacent non-Exa evidence only:

- HRI-03 asserts 138 endpoints enrolled and 58 boards cataloged, but HRI-04
  (automatic dispatch into qualification/publication) and HRI-05 (receipts,
  fairness, observation) remain OPEN:
  `docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:113-123`.
- The only lake-to-D1 admission gate shown in code selects
  `review_status = 'auto_approved'`: `scripts/lake/sync-to-d1.ts:229-232`.
- No committed receipt maps `batch_20260927_8001e34738`, the 488 corpus, or the
  108 labels to published jobs. The batch ID appears only in the HRI plan text
  (`docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:115`).
- Repo policy explicitly distinguishes lake acceptance from website publication:
  `docs/plans/HUMAN_RESEARCH_INTAKE_PLAN.md:108-109`.

Conclusion: reservoir -> admitted source -> published jobs cannot be verified
from committed evidence; for Exa specifically it is NOT IN REPO.

## 5. Where live numbers would come from

Not queried in this audit. Live Exa/reservoir counts would require the Turso
acquisition database and D1 serving database.

Turso tables (schema in `scripts/lake/init-lake.ts`):

| Table | Purpose / relevant fields |
| --- | --- |
| `lake_intake_batches` | Batch provenance/counts: `batch_id`, `submitter_origin`, `content_hash`, `item_count`, `accepted_count`, `duplicate_count`, `rejected_count`, `status` (`scripts/lake/init-lake.ts:232-247`) |
| `lake_intake_items` | Per-company leads: `company_name`, `website`, `domain`, `focus_group`, `priority`, `status`, `prospecting_status`, `discovered_sources_json` (`scripts/lake/init-lake.ts:251-274`) |
| `lake_ats_discovery` | Tenant probes/admission: `domain`, `company_hint`, `ats_family`, `tenant_slug`, `review_status`, `job_count`, `qualified_ready`, `ph_rate` (`scripts/lake/init-lake.ts:140-158`) |
| `lake_candidate_jobs` | Candidate status and publication sync: `status`, `ph_eligibility`, `sighting_count`, `synced_to_d1_at` (`docs/DATA_LAKE_OPERATIONS.md:36`) |
| `lake_sightings` | Duplicate/re-sighting provenance (`docs/DATA_LAKE_OPERATIONS.md:37`) |
| `lake_replay_events` | Replay/audit transitions (`docs/DATA_LAKE_OPERATIONS.md:38`) |
| `lake_runs` | CLI/run ledger (`docs/DATA_LAKE_OPERATIONS.md:40`) |

D1 tables: `source_registry` (admission/compliance/operational state,
`packages/db/migrations/0036_registry_foundation.sql:56-80`), `opportunities`
(published rows), and `source_publication_ledger` (publication receipts,
`packages/db/migrations/0041_publication_ledger.sql:5-18`).

Scripts that would produce the counts:

- `scripts/lake/inspect-lake-ats.ts` groups `lake_intake_items` by focus group,
  priority, processed, ATS-discovered, and board-cataloged.
- `scripts/lake/human-intake.ts` produces intake batch receipts.
- `scripts/lake/process-intake.ts` produces prospecting receipts and enrolls ATS
  discoveries.
- `scripts/lake/domain-ats-discovery.ts` evaluates/enrolls ATS tenants.
- `scripts/lake/reconcile-discovered-corpus.ts` reads
  `review_status = 'discovered'`.
- `scripts/lake/sync-to-d1.ts` applies the `auto_approved` publication gate.

Example live queries (illustrative; NOT executed):

```sql
SELECT COUNT(*) FROM lake_intake_batches;
SELECT COUNT(*) AS items, COUNT(DISTINCT lower(company_name)) AS companies,
       COUNT(DISTINCT domain) AS domains
FROM lake_intake_items;
SELECT review_status, ats_family, COUNT(*)
FROM lake_ats_discovery
GROUP BY review_status, ats_family;
SELECT status, COUNT(*)
FROM lake_candidate_jobs
GROUP BY status;
SELECT compliance_state, operational_state, COUNT(*)
FROM source_registry
GROUP BY compliance_state, operational_state;
```

No Exa label exists in any table, so even these queries cannot isolate an
"Exa reservoir" unless the source rows carry explicit `exa_research:*` provenance
in `submitter_origin` or `discovery_origin`; the committed docs say the 108-label
reference is not a receipt proving such a batch exists in Turso
(`docs/strategies/PH_REMOTE_SOURCE_PRIORITY_STRATEGY.md:90-95`).

Changed files: `docs/audits/2026-12-04-EXA-RESERVOIR-AUDIT.md`
