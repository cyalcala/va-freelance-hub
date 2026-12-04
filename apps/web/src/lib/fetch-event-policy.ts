/**
 * Which per-run source results are worth a durable `source_fetch_events` row.
 *
 * 2026-12-04 poll-storm fix. Sources whose policy keeps them disabled
 * (`needs_review`, `paused`, `deprecated`: mostly Ashby/Breezy/Greenhouse ATS
 * tenants plus sentinel auto-pauses) are never fetched over the network, but
 * every scrape tick (every 10 min, plus pulse calls) still wrote one skipped,
 * zero-count event row per source. Measured on 2026-12-04: 48 needs_review
 * sources produced 10,848 rows in 24h and paused sources ~6,102, all with 0
 * items. Each row (and each later retention DELETE) also writes 4 secondary
 * index entries, which is the bulk of the table's D1 write and prune load.
 *
 * Policy: a dormant policy skip is recorded only on the first tick of each UTC
 * day (one heartbeat row per dormant source per day, so audits and
 * reconciliation still see it). Every real fetch, failure, yield and every
 * skip of an `allowed` source (cadence, rotation, robots, duplicates) is still
 * recorded on every tick. The scrape response still lists all results.
 */

const DORMANT_COMPLIANCE = new Set(["needs_review", "paused", "deprecated"]);

/** Width of the once-per-UTC-day heartbeat window; equals the cron period. */
export const DORMANT_SKIP_HEARTBEAT_WINDOW_MINUTES = 10;

export interface FetchEventCandidate {
  complianceStatus?: unknown;
  ok?: unknown;
  skipped?: unknown;
  count?: unknown;
}

/** True only for a policy-disabled skip that did no network work and found nothing. */
export function isDormantPolicySkip(result: FetchEventCandidate): boolean {
  return (
    result.skipped === true &&
    result.ok === true &&
    (result.count ?? 0) === 0 &&
    typeof result.complianceStatus === "string" &&
    DORMANT_COMPLIANCE.has(result.complianceStatus)
  );
}

/**
 * True on the first window of each UTC day. With a 10-minute cron exactly one
 * tick per day matches. An unparseable clock fails toward recording.
 */
export function isDormantSkipHeartbeatTick(observedAt: string): boolean {
  const ms = Date.parse(observedAt);
  if (!Number.isFinite(ms)) return true;
  const d = new Date(ms);
  return d.getUTCHours() === 0 && d.getUTCMinutes() < DORMANT_SKIP_HEARTBEAT_WINDOW_MINUTES;
}

/** Keeps input order; `toRecord.length + suppressedDormant === results.length`. */
export function selectFetchEventsToRecord<T extends FetchEventCandidate>(
  results: readonly T[],
  observedAt: string,
): { toRecord: T[]; suppressedDormant: number } {
  if (isDormantSkipHeartbeatTick(observedAt)) {
    return { toRecord: [...results], suppressedDormant: 0 };
  }
  const toRecord = results.filter((r) => !isDormantPolicySkip(r));
  return { toRecord, suppressedDormant: results.length - toRecord.length };
}
