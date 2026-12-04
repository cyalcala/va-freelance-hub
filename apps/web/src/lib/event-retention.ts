/**
 * Bounded retention for `source_fetch_events`.
 *
 * The prune route used to remove every expired row with one unbounded DELETE
 * (10k-15k rows a day, each also removing 4 secondary-index entries). On
 * 2026-12-04 07:18 Manila that request failed fast with HTTP 500 and the
 * duplicate-archive work in the same request was reported as failed too.
 * Deleting in small LIMIT batches keeps each D1 statement cheap, caps the
 * per-run write volume (the remainder is picked up by the next daily run),
 * and a failing batch keeps earlier progress and is reported, not thrown.
 */

export const EVENT_RETENTION_BATCH_SIZE = 1000;
export const EVENT_RETENTION_MAX_BATCHES = 25;

export interface RetentionOutcome {
  ok: boolean;
  deleted: number;
  batches: number;
  /** True when the batch cap stopped the loop with rows possibly left. */
  capped: boolean;
  error?: string;
}

/**
 * `deleteBatch(limit)` deletes at most `limit` expired rows and returns how
 * many it changed. Stops on a short batch, on the cap, or on the first error.
 * Invariants: batches <= maxBatches; deleted <= batches * batchSize.
 */
export async function pruneInBoundedBatches(
  deleteBatch: (limit: number) => Promise<number>,
  options: { batchSize?: number; maxBatches?: number } = {},
): Promise<RetentionOutcome> {
  const batchSize = Math.max(1, Math.floor(options.batchSize ?? EVENT_RETENTION_BATCH_SIZE));
  const maxBatches = Math.max(1, Math.floor(options.maxBatches ?? EVENT_RETENTION_MAX_BATCHES));
  let deleted = 0;
  let batches = 0;
  while (batches < maxBatches) {
    let changed: number;
    try {
      changed = await deleteBatch(batchSize);
    } catch (error) {
      return { ok: false, deleted, batches, capped: false, error: error instanceof Error ? error.message : String(error) };
    }
    batches += 1;
    const n = Number.isFinite(changed) && changed > 0 ? Math.min(Math.floor(changed), batchSize) : 0;
    deleted += n;
    if (n < batchSize) return { ok: true, deleted, batches, capped: false };
  }
  return { ok: true, deleted, batches, capped: true };
}
