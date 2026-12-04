# vfh-verus

Verus proofs for the loop and arithmetic kernels of `crates/vfh-math-core`.
`vfh_math_verus.rs` mirrors each kernel line for line (same branches and integer
widths) and proves overflow freedom plus the `ensures` clauses:

| Kernel | Card | Proved |
| --- | --- | --- |
| `coverage::marginal_coverage` | MATH-03 | loop terminates; result is the exact count of new ids and `<= candidate.len()` |
| `allocation::round_robin_share` | MATH-01 | exact share; shares add back to the budget (`round_robin_conserves`) |
| `queue::next_queue_depth` | MATH-02 | `max(0, Q + a - c)`, `None` only on `u64` overflow |
| `polling::poll_interval_ms` | MATH-04 | result in `[min, max]` (or `max` when inverted) |
| `calendar::days_in_month` | MATH-07 | 28..=31, leap February, 30-day months |
| `concentration::share_room` | MATH-08 | the room keeps the share under the ceiling and is maximal |
| `qualification::wilson_lower_at_least` | MATH-05 | exact integer criterion, no `u128` overflow for any input |

Run: `source /workspace/vfh-toolchain/env.sh && verus proofs/vfh-verus/vfh_math_verus.rs`
