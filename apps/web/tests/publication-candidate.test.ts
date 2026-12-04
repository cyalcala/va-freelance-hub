import { describe, expect, test } from "bun:test";
import { publishPublicExposure } from "@va-hub/scraper";
import { isPublicationOwnershipCandidate, type PublicationOwnershipFields } from "../src/lib/publication-candidate";
import { FakePublicationDatabase } from "./publication-db-fake";

// Hunter Pulse run 47260175693 (and schedule takeovers 46300099224 /
// 46539282408) ended "Publication outcome UNKNOWN": the gateway re-reads
// acknowledged rows after the write and fails closed when one is stale or
// lacks an outbound URL. This pins the pre-write filter to the gateway oracle.

const NOW = "2026-12-04T03:34:30.000Z";
const LONG = `https://example.test/${"a".repeat(2100)}`;

// The gateway's own SQL projection of the ownership read (length caps, enum → NULL).
function project(row: PublicationOwnershipFields) {
  const len = (v: string) => [...v].length;
  return {
    id: 7,
    postedAt: typeof row.postedAt === "string" && len(row.postedAt) <= 35 ? row.postedAt : null,
    sourceUrl: typeof row.sourceUrl === "string" && len(row.sourceUrl) <= 2048 ? row.sourceUrl : null,
    applicationUrl: typeof row.applicationUrl === "string" && len(row.applicationUrl) <= 2048 ? row.applicationUrl : null,
    locationType: ["remote", "onsite", "hybrid"].includes(row.locationType as string) ? row.locationType : null,
  };
}

async function gatewayAccepts(row: PublicationOwnershipFields): Promise<boolean> {
  const db = new FakePublicationDatabase({ ownership: [{ ownedCount: 1, postingRows: JSON.stringify([project(row)]) }] });
  const result = await publishPublicExposure(db, {
    sourceId: "we-work-remotely", now: NOW, tickKey: "scrape-gate:t", retryKey: "k", proposedCount: 1,
    persist: async () => ({ publishedCount: 1, ids: [7] }),
  });
  if (result.ok) return true;
  expect(result).toMatchObject({ code: "POST_PERSISTENCE_FAILURE", exposure: "UNKNOWN" });
  return false;
}

const base = { postedAt: "2026-12-01T00:00:00.000Z", sourceUrl: "https://example.test/jobs/1", applicationUrl: null, locationType: "remote" };
const vectors: Array<[string, PublicationOwnershipFields]> = [
  ["fresh remote", base],
  ["fresh null location", { ...base, locationType: null }],
  ["fresh unknown location enum", { ...base, locationType: "anywhere" }],
  ["stale (31 days)", { ...base, postedAt: "2026-11-03T00:00:00.000Z" }],
  ["exactly 30 days", { ...base, postedAt: "2026-11-04T03:34:30.000Z" }],
  ["future", { ...base, postedAt: "2026-12-05T00:00:00.000Z" }],
  ["missing postedAt", { ...base, postedAt: null }],
  ["invalid postedAt", { ...base, postedAt: "yesterday" }],
  ["onsite", { ...base, locationType: "onsite" }],
  ["hybrid", { ...base, locationType: "hybrid" }],
  ["no source url", { ...base, sourceUrl: null }],
  ["non-http source url", { ...base, sourceUrl: "javascript:alert(1)" }],
  ["over-long source url", { ...base, sourceUrl: LONG }],
  ["over-long source url, valid apply url", { ...base, sourceUrl: LONG, applicationUrl: "https://example.test/apply" }],
  ["valid apply url", { ...base, applicationUrl: "https://example.test/apply/1" }],
  ["junk apply url falls back to source", { ...base, applicationUrl: "not a url" }],
  ["over-long apply url", { ...base, applicationUrl: LONG }],
];

describe("isPublicationOwnershipCandidate mirrors the gateway post-write ownership check", () => {
  for (const [name, row] of vectors) {
    test(name, async () => {
      expect(isPublicationOwnershipCandidate(row, NOW)).toBe(await gatewayAccepts(row));
    });
  }

  test("the regression vectors are actually rejected (not vacuous)", () => {
    expect(isPublicationOwnershipCandidate(base, NOW)).toBe(true);
    expect(isPublicationOwnershipCandidate({ ...base, postedAt: "2026-11-03T00:00:00.000Z" }, NOW)).toBe(false);
    expect(isPublicationOwnershipCandidate({ ...base, sourceUrl: null }, NOW)).toBe(false);
  });
});
