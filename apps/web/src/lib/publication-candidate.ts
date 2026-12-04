import {
  MAX_URL_INPUT_LENGTH,
  assessPostingFreshness,
  hasExplicitNonRemoteLocationType,
  resolvePublicationOutboundUrl,
} from "@va-hub/scraper";

/** Raw D1 column values the publication gateway re-reads after a write. */
export type PublicationOwnershipFields = {
  postedAt: unknown;
  sourceUrl: unknown;
  applicationUrl: unknown;
  locationType: unknown;
};

const chars = (value: string) => [...value].length;

/**
 * Pre-write mirror of the gateway's post-write ownership predicate
 * (`hasCurrentOwnership` in packages/scraper/publication-gateway.ts).
 *
 * The gateway re-reads every acknowledged ID after persistence and reports
 * POST_PERSISTENCE_FAILURE (publication outcome UNKNOWN) when any row is stale,
 * future-dated, lacks a resolvable outbound URL, or is explicitly non-remote.
 * Activation paths that select rows without those predicates therefore write
 * first and fail afterwards, leaving the row public and the run UNKNOWN.
 * Callers filter with this before proposing, so such rows stay hidden instead.
 *
 * It applies the same SQL projection (length caps / enum → NULL) and then the
 * same JS checks. It may only ever be equal or stricter than the gateway.
 */
export function isPublicationOwnershipCandidate(row: PublicationOwnershipFields, now: string): boolean {
  const postedAt = typeof row.postedAt === "string" && chars(row.postedAt) <= 35 ? row.postedAt : null;
  const sourceUrl = typeof row.sourceUrl === "string" && chars(row.sourceUrl) <= MAX_URL_INPUT_LENGTH ? row.sourceUrl : null;
  const applicationUrl = typeof row.applicationUrl === "string" && chars(row.applicationUrl) <= MAX_URL_INPUT_LENGTH
    ? row.applicationUrl : null;
  const locationType = row.locationType === "remote" || row.locationType === "onsite" || row.locationType === "hybrid"
    ? row.locationType : null;
  if (assessPostingFreshness(postedAt, now).state !== "WITHIN_WINDOW") return false;
  if (!resolvePublicationOutboundUrl(sourceUrl, applicationUrl)) return false;
  if (locationType !== null && locationType !== "remote") return false;
  return !hasExplicitNonRemoteLocationType(locationType);
}
