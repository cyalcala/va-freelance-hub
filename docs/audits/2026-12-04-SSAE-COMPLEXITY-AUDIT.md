# SSAE Complexity Audit — 2026-12-04

> **Orchestrator review (2026-12-04 16:35 PHT).** OpenCode (flint-40b-free) drafted this. I re-read the key lines.
>
> **Linear work hidden behind Top-K: confirmed in these places.**
> - `dueWork` (`candidate-pool.ts:541-553`) walks the whole `populationOrder` before `slice(0, limit)`. The docstring says this "avoids an O(N) rescore per epoch". That is true for *rescoring*, but the scan itself is O(N) plus the cost of `populationOrder`.
> - `rankSources` (`source-ranker.ts:631-637`) scores every source and fully sorts before slicing to `topK`, so it is O(S log S).
> - `selectFromPool` and `boundedRebuildTick` also fully sort before their bounds.
>
> **Allocator scaling, measured (docs/evidence/ssae10-scaling-2026-12-04).** `canonicalOrder` costs O(N log N) over *all* candidates it receives: 604 ms at 1M shuffled. `allocate` is O(N): 102 ms. `allocateEpoch` bounds *selections*, not the scan.
>
> **Remedy, not implemented here.** None of these paths is a production runtime caller today. If one becomes one, maintain a due-index (a min-heap keyed by `cold_revisit_due_at`, plus a rescore-debt set) so `dueWork` costs O(k log N). Use partial selection (`nth_element` / a size-K heap, O(S log K)) for `rankSources`.

Scope: every exported function in the SSAE lake modules
(`scripts/lake/candidate-pool.ts`, `scripts/lake/source-ranker.ts`,
`scripts/lake/processing-modes.ts`, `scripts/lake/shadow-decisions.ts`,
`scripts/lake/job-delta-replay.ts`) and the allocator kernel
(`packages/scraper/ssae10-allocator.ts`), plus the specific top-K / bounded-work
questions from the audit brief.

Read-only audit. No source, test, build, deploy or network action was taken.

## 1. Input-size vocabulary

- `N` — number of candidate entries / ranked candidates in play.
- `S` — number of source memory records fed to a ranker or pool.
- `H` — number of allocator host slots.
- `K` — top-K / limit applied downstream (topK, maxPoolSize, maxDueWorkPerEpoch,
  rebuildBatchSize).

## 2. `scripts/lake/candidate-pool.ts`

### `populationOrder` — `scripts/lake/candidate-pool.ts:215`

Input: `E` entries, `O` overflow rows.

Quote (`scripts/lake/candidate-pool.ts:216-223`):

```ts
const ids = Object.keys(pool.entries).sort((a, b) => { ... });
for (const o of [...pool.overflow].sort((a, b) => compareIds(a.source_id, b.source_id))) {
  ids.push(o.source_id);
}
```

- Time: `Object.keys(...).sort(...)` is O(E log E) over the E entry keys
  (comparator at :219); spread + sort over overflow is O(O log O); push is O(1) per
  element. Total O(E log E + O log O).
- Memory: O(E + O) for the returned id array.
- Top-K before full pass: n/a (full ordering is the contract).

### `createPool` — `scripts/lake/candidate-pool.ts:314`

Input: `S` seeds; `maxPopulation` (default 5000, :150).

Quote (`scripts/lake/candidate-pool.ts:321-325`):

```ts
const ordered = [...seeds].sort((a, b) => ...);
const retained = ordered.slice(0, config.maxPopulation);
const deferred = ordered.slice(config.maxPopulation);
```

- Time: spread + sort O(S log S); two slices O(S). Memory O(S).
- Top-K before full pass: YES — the full sort happens before the `maxPopulation`
  slice (:321-325).

### `applyEvents` — `scripts/lake/candidate-pool.ts:414`

Input: pool `E`, events `Ev`, touched families `F`, member fan-out `M`.

- Time: clone O(E) (:232-245), event loop O(Ev), per-family `recomputeSummary` over
  `member_source_ids` O(M). Total O(E + Ev + F·M). Memory O(E + Ev).

### `dueWork` — `scripts/lake/candidate-pool.ts:522`  *(key answer below)*

Input: pool entries/families, limit `L = maxDueWorkPerEpoch` (default 200,
`scripts/lake/candidate-pool.ts:155`; override at :527).

Quote (`scripts/lake/candidate-pool.ts:527`, `scripts/lake/candidate-pool.ts:552-553`):

```ts
const limit = options.limit ?? pool.config.maxDueWorkPerEpoch;
const work: DueWork[] = [];
...
const truncated = work.length > limit;
return { work: truncated ? work.slice(0, limit) : work, population: pool.population, truncated };
```

- Answer to the brief: **YES**. Before the limit is applied, `dueWork` walks every
  family (`Object.values(pool.families)`, :530) and walks the whole population via
  `populationOrder(pool)` (:541), which begins with `Object.keys(pool.entries).sort(...)`
  (:216). It then accumulates the complete due set into the `work` array before
  truncating with `work.slice(0, limit)` (:552-553).
- Pre-limit full pass: YES. Time before truncation O(F + E log E + E); memory before
  truncation O(D) for the full due set, then slice to O(L).
- Note: the module header comment (:519-520) claims the module avoids an O(N) rescore
  per epoch, but the bounded listing still performs a full population scan before
  applying `maxDueWorkPerEpoch`.

### `markScored` — `scripts/lake/candidate-pool.ts:557`

Input: `scored` list. Time O(scored.length) plus clone O(E); memory O(E).

### `admissibleCandidates` — `scripts/lake/candidate-pool.ts:590`

Quote (:591-593):

```ts
return sortByScoreDesc(
  ranked.filter((r) => !r.excluded && r.feasibility.permitted && r.feasibility.hardGate === "NONE")
);
```

- Time: filter O(S) then `sortByScoreDesc` O(S log S) (spread + sort at :248-250).
- Full sort precedes any downstream top-K handling in the caller; no slice here.

### `selectFromPool` — `scripts/lake/candidate-pool.ts:606`

- :617 loop over `admissibleCandidates(ranked)`; :627-634 incumbents/challenger
  pool full sorts via `sortByScoreDesc` O(E log E); :638-653 incumbent loop breaking at
  `maxPoolSize` (:639); :656-685 challenger loops breaking at maxPoolSize (:657, :673);
  :691 demotion loop over all entries O(E).

- Pre-top-K full pass: YES — full sorts of incumbent/challenger sets at :627-634 occur
  before the bounded selection loops that break at `maxPoolSize` (:639, :657, :673).

### `boundedRebuildTick` — `scripts/lake/candidate-pool.ts:754`

Quote (:757-759):

```ts
const ids = populationOrder(next);
const batchSize = Math.max(1, next.config.rebuildBatchSize);
const batchCount = Math.min(batchSize, ids.length);
```

- Time: full sort through `populationOrder` O(E log E) at :757 precedes the batch bound
  `Math.min(rebuildBatchSize, ids.length)` at :759. Then batch loop O(batchCount) and a
  full loop over families for staleness (:796).

- Pre-limit full pass: YES — full population sort before batch limit.

### `auditSample` — `scripts/lake/candidate-pool.ts:819`

- :820 `populationOrder(pool)` full sort O(E log E); :823 stride loop O(E); memory O(sample).

### `poolStats` — `scripts/lake/candidate-pool.ts:846`

- :854-855 O(E); :857-860 filter/map/sort O(E log E); :863-868 O(Sel).

## 3. `scripts/lake/source-ranker.ts`

### Constant — `scripts/lake/source-ranker.ts:210-217`

`DEFAULT_RANKER_CONFIG.topK = 50` (:211).

### Constant-time per-source helpers

- `materialDigestsChanged` :258 — O(1) field compares.
- `selectProcessingMode` :278 / `selectProcessingModeWithDigests` :343 — O(1)
  (version keys checked in fixed arrays of size 7).
- `evaluateFeasibility` :396 — O(1). `estimateMarginalYield` :449 — O(1).
  `estimateCostCents` :465 — O(1). `computeFreshnessBonus` :477 — O(1).
  `computeDiversityBonus` :489 — O(1). `checkColdRevisit` :510 — O(1).

### `rankSources` — `scripts/lake/source-ranker.ts:531`

Quote (`scripts/lake/source-ranker.ts:540-545`, `scripts/lake/source-ranker.ts:632-637`):

```ts
for (const record of input.sources) { ...score every source... }
...
ranked.sort((a, b) => b.score - a.score);   // :632
...
const topRanked = ranked.slice(0, config.topK);  // :637
```

- Time: scoring loop O(S); full sorts O(S log S) at :632-634; top-K slice O(K).
- Pre-top-K full pass: **YES** — every source is scored (:540-629), then all eligible
  sources are sorted (:632-634), then sliced to `topK` (:637). No top-K selection precedes
  the full scoring/sort.

### `buildSourceMemoryRecords` — `scripts/lake/source-ranker.ts:659`

- Async DB reads via `getLakeClient().execute` (:663-691); client-side loop over registry
  rows O(R). DB-side aggregation is not fully derivable here.

## 4. `scripts/lake/processing-modes.ts`

All exported functions are O(1) per source decision input:

- `evaluateCacheValidity` :132 — fixed VERSION_KEYS loop (7 keys) O(1).
- `decideProcessingMode` :262 — composes O(1) callees; arrays bounded by constants.
- `applyConditionalResponse` :485 — O(1).
- `planBoundedReplay` :584 — O(1) arithmetic.
- `generateProcessingModeReceipt` :658 — O(1) serialization of small decision.

## 5. `scripts/lake/shadow-decisions.ts`

- `runShadowDecisionCycle` :111 — control selector + `rankSources` + comparison; O(S log S)
  for the treatment path, O(S) control path; DB concentration path when unconfigured.
- `runMultiEpochShadowDecisions` :266 — O(Σ epochs × S).
- `generateShadowReceipt` :284 — O(1) + receipt over decisions.
- `compareSelectorOutputs` :515 — Maps/Sets over top-K outputs; decision loop O(U) over
  the union set; overlap/Spearman O(U).

## 6. `scripts/lake/job-delta-replay.ts`

- `closeDependencies` :229 — loop over changed deps O(D), closure fields O(M) (M ≤ 7).
- `proveCompleteSnapshot` :328 — Sets over observed/expected O(O + E).
- `selectAffectedCohort` :450 — `[...input.records].sort(...)` at :457 O(R log R) before the
  per-record loop O(R) at :459; filters O(R).
- `planExactBoundedReplay` :685 — composes `selectAffectedCohort` O(R log R), snapshot O(R),
  filters O(R), `replayable.slice` :742 O(B).
- `propagateWithdrawals` :807 — Maps O(R) + batch loop O(B).
- `applyReplayDecision` :932 — O(1) per decision (+ lineage array copies).
- `generateReplayReceipt` :1125 — O(B) over batch.
- `emptyReplayState` :908, `emptyReplayRecord` :1183 — O(1).

## 7. `packages/scraper/ssae10-allocator.ts`

- `fits` :42, `addResources` :60, `mayAdmit` :78, `precedes` :92 — O(1).
- `canonicalOrder` :102 — `[...cands].sort(...)` O(K log K) plus spread O(K); memory O(K).
- `allocate` :115 — validation loop O(K) at :125-133; greedy loop O(K) at :140-149 (with
  `mayAdmit` budget/kMax checks at :78, :143); memory `selected` O(K) + `hostCounts` O(H).

## 8. Specific answers

1. **Does `candidate-pool.ts` sort/scan all due work before truncating to
   `maxDueWorkPerEpoch` (line ~527)?**
   **YES.** `dueWork` (:522) reads `limit` from `pool.config.maxDueWorkPerEpoch`
   (:527, default 200 at :155), accumulates the full due set (:530-550, including the
   full `populationOrder` sort at :541), and only truncates at :552-553 with
   `work.slice(0, limit)`.

2. **Does `rankSources` score every source before slicing top-K?**
   **YES.** The scoring loop runs over all of `input.sources` (:540-629), full sorts run
   (:632-634), and only then `ranked.slice(0, config.topK)` (:637).

3. **Does `selectFromPool` full-sort before bounded selection?**
   **YES.** Full incumbent/challenger sorts at :627-634 precede bounded selection loops
   that break at `maxPoolSize` (:639, :657, :673).

## 9. Unclear complexity citations

- `scripts/lake/source-ranker.ts:659` (`buildSourceMemoryRecords`) — DB aggregation cost
  is not fully derivable from the quoted code: **UNCLEAR** for server-side SQL cost; client
  side is O(R).
