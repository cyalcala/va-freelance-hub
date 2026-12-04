# SSAE-10 allocator scaling — measured 2026-12-04 (box, Bun 1.4.4)

- `results.json`: `packages/scraper/ssae10-allocator.bench.test.ts` with `SSAE10_BENCH_FULL=1`
  (adversarial: 90% one host, heavy score ties, top-10% infeasible, early rows_read exhaustion).
  Its input is near reverse-sorted, so its sort times are optimistic.
- `shuffled-results.jsonl`: `bun docs/evidence/ssae10-scaling-2026-12-04/shuffled-bench.ts`
  (uniformly shuffled input, 50 score levels → many ties): the realistic sort cost.
  1M candidates: sort ≈ 0.6 s, allocate ≈ 0.1 s, single run.

Complexity: canonicalOrder O(N log N) + allocate O(N + H) (one validation pass, one host-reset
pass, one greedy pass). No Top-K shortcut hides the O(N) pass: every candidate is read.
Single runs on a shared box; treat as order-of-magnitude, not SLOs.
