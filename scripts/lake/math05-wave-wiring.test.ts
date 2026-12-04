// MATH-05 wiring: default-off auto-publish modes, F-W2-1 cached-digest upgrade
// and material-digest parity with the Rust core fixture.
import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import {
  decideAutoPublish,
  JEV_MIN_CONFIDENCE,
  MIN_JOBS_FOR_RATE,
  PUBLISH_PH_RATE_FLOOR,
  REJECT_PH_RATE_FLOOR,
  type AutoPublishInput,
  type PublishAction,
} from "./auto-publish-policy";
import {
  materialDigestsChanged,
  selectProcessingMode,
  selectProcessingModeWithDigests,
  CURRENT_VERSIONS,
  type MaterialDigests,
  type SourceMemoryRecord,
} from "./source-ranker";
import { mathClearedExact } from "../../packages/scraper/math05-wilson";

function exactExpectedAction(input: AutoPublishInput): PublishAction {
  const qualifiedReady = Math.max(0, Math.floor(input.qualifiedReady));
  const totalJobs = Math.max(0, Math.floor(input.totalJobs));
  if (input.optOut) return "REJECT";
  if (qualifiedReady <= 0 || totalJobs < MIN_JOBS_FOR_RATE) return "HOLD";
  if (qualifiedReady / totalJobs < REJECT_PH_RATE_FLOOR) return "REJECT";
  if (mathClearedExact(qualifiedReady, totalJobs)) return "PUBLISH";
  const jevConfident = (input.jevConfidence ?? 0) >= JEV_MIN_CONFIDENCE;
  if (jevConfident && input.jevChoice === "ADMIT") return "PUBLISH";
  if (jevConfident && input.jevChoice === "REJECT") return "REJECT";
  return "HOLD";
}

function grid(): AutoPublishInput[] {
  const inputs: AutoPublishInput[] = [];
  const totals = [0, 1, 2, 3, 4, 5, 10, 19, 20, 21, 40, 50, 100, 200, 306];
  const qualified = [0, 1, 2, 3, 4, 5, 10, 19, 20, 21, 40, 50, 100, 122];
  for (const totalJobs of totals) {
    for (const qualifiedReady of qualified) {
      inputs.push({ sourceId: "grid:source", totalJobs, qualifiedReady, inventory: null });
    }
  }
  inputs.push(
    { sourceId: "grid:optout", totalJobs: 100, qualifiedReady: 50, optOut: true, inventory: null },
    {
      sourceId: "grid:jev-admit",
      totalJobs: 40,
      qualifiedReady: 4,
      jevChoice: "ADMIT",
      jevConfidence: 0.8,
      inventory: null,
    },
    {
      sourceId: "grid:jev-reject",
      totalJobs: 40,
      qualifiedReady: 4,
      jevChoice: "REJECT",
      jevConfidence: 0.8,
      inventory: null,
    },
    {
      sourceId: "grid:jev-weak",
      totalJobs: 40,
      qualifiedReady: 4,
      jevChoice: "ADMIT",
      jevConfidence: 0.4,
      inventory: null,
    },
  );
  return inputs;
}

describe("MATH-05 auto-publish defaults", () => {
  it("omitted and off modes are byte-identical and carry no exact field", () => {
    for (const input of grid()) {
      const omitted = decideAutoPublish(input);
      const off = decideAutoPublish({ ...input, wilsonMode: "off" });
      expect(omitted).toEqual(off);
      expect(off.wilsonExactCleared).toBeUndefined();
    }
  });

  it("exact mode uses the exact kernel for the math decision and keeps the float for display", () => {
    for (const input of grid()) {
      const exact = decideAutoPublish({ ...input, wilsonMode: "exact" });
      const off = decideAutoPublish(input);
      expect(exact.action).toBe(exactExpectedAction(input));
      expect(exact.wilsonLower).toBe(off.wilsonLower);
      expect(exact.wilsonExactCleared).toBe(
        mathClearedExact(Math.max(0, Math.floor(input.qualifiedReady)), Math.max(0, Math.floor(input.totalJobs))),
      );
    }
  });

  it("shadow mode preserves today's decision and adds only wilsonExactCleared", () => {
    for (const input of grid()) {
      const off = decideAutoPublish(input);
      const shadow = decideAutoPublish({ ...input, wilsonMode: "shadow" });
      const { wilsonExactCleared, ...rest } = shadow;
      expect(rest).toEqual(off);
      expect(wilsonExactCleared).toBe(
        mathClearedExact(Math.max(0, Math.floor(input.qualifiedReady)), Math.max(0, Math.floor(input.totalJobs))),
      );
    }
  });

  it("keeps the declared publish floor in exact mode", () => {
    expect(PUBLISH_PH_RATE_FLOOR).toBe(0.2);
    const decision = decideAutoPublish({ sourceId: "x", totalJobs: 306, qualifiedReady: 122, inventory: null, wilsonMode: "exact" });
    expect(decision.action).toBe("PUBLISH");
  });
});

const T0 = "2026-10-04T00:00:00.000Z";

function record(overrides: Partial<SourceMemoryRecord> = {}): SourceMemoryRecord {
  return {
    source_id: "src-001",
    provider_id: "provider-a",
    declared_capability: "rss_xml",
    endpoint_url: "https://example.invalid/feed.xml",
    payload_kind: "xml",
    selected_processor: "rss-v1",
    routing_warnings: [],
    fetch_state: {
      etag: '"v1"',
      last_modified: null,
      last_body_hash: "body-1",
      last_fetch_at: T0,
      last_fetch_ok: true,
      consecutive_failures: 0,
      backoff_until: null,
    },
    lake_state: {
      last_raw_observation_id: 1,
      last_candidate_count: 12,
      last_qualified_ready: 3,
      last_ingestion_at: T0,
      last_sighting_at: T0,
    },
    publication_state: {
      compliance_state: "allowed",
      operational_state: "active",
      policy_expiry: null,
      opt_out: false,
      lease_expiry: null,
      last_decision: null,
      last_decision_at: null,
      last_publication_at: null,
      last_publication_count: 0,
      last_publication_mode: "unlimited",
      concentration_status: "OK",
    },
    health_rollup: {
      recent_success_rate: 1,
      recent_ph_rate: 0.4,
      recent_false_ph_rate: 0,
      last_quality_check_at: T0,
      robots_last_checked_at: T0,
      robots_allows: true,
    },
    version_deps: { ...CURRENT_VERSIONS },
    retention: {
      raw_observation_ttl_days: 30,
      candidate_ttl_days: 14,
      sighting_ttl_days: 90,
      fetch_state_ttl_days: 7,
      publication_receipt_ttl_days: 365,
    },
    replay_coverage: {
      can_replay_geo_gate: true,
      can_replay_triage: true,
      can_replay_fingerprint: true,
      can_replay_conditional: true,
      can_replay_publication: true,
      missing_fields: [],
    },
    material_digests: {
      fingerprint_hash: "fp-1",
      content_hash: "ch-1",
      description_hash: "dh-1",
      policy_hash: "ph-1",
    },
    ...overrides,
  };
}

describe("F-W2-1 selectProcessingModeWithDigests cached digest upgrade", () => {
  it("equals the legacy selector with no snapshot, and the legacy selector keeps F-W2-1", () => {
    const base = record();
    expect(selectProcessingModeWithDigests(base, CURRENT_VERSIONS, undefined)).toEqual(
      selectProcessingMode(base, CURRENT_VERSIONS),
    );
    expect(selectProcessingModeWithDigests(base, CURRENT_VERSIONS, null)).toEqual(
      selectProcessingMode(base, CURRENT_VERSIONS),
    );
    expect(selectProcessingMode.length).toBe(2);
    expect(selectProcessingMode(base, CURRENT_VERSIONS).mode).toBe("REUSE");

    const changed = record({
      material_digests: {
        fingerprint_hash: "fp-2",
        content_hash: "ch-2",
        description_hash: "dh-2",
        policy_hash: "ph-2",
      },
    });
    // The F-W2-1 characterization: no cached digest snapshot, so still REUSE.
    expect(selectProcessingMode(changed, CURRENT_VERSIONS).mode).toBe("REUSE");
  });

  it("upgrades a would-be REUSE to BOUNDED_REPLAY with IDENTITY when cached digests differ", () => {
    const base = record();
    const decision = selectProcessingModeWithDigests(base, CURRENT_VERSIONS, {
      fingerprint_hash: "fp-1",
      content_hash: "ch-CHANGED",
      description_hash: "dh-1",
      policy_hash: "ph-1",
    });
    expect(decision.mode).toBe("BOUNDED_REPLAY");
    expect(decision.reason).toBe("Material digest changed - cached mode is not content-valid");
    expect(decision.dependencies).toEqual(["IDENTITY"]);
  });

  it("reuses when the cached digests match", () => {
    const base = record();
    const decision = selectProcessingModeWithDigests(base, CURRENT_VERSIONS, { ...base.material_digests });
    expect(decision.mode).toBe("REUSE");
  });

  it("never overrides a non-REUSE legacy decision", () => {
    const versionChanged = record({
      version_deps: { ...CURRENT_VERSIONS, jev_version: "jev-1.12" },
    });
    const decision = selectProcessingModeWithDigests(versionChanged, CURRENT_VERSIONS, {
      fingerprint_hash: "different",
      content_hash: "different",
      description_hash: null,
      policy_hash: "different",
    });
    expect(decision.mode).toBe("REINDEX");
  });
});

interface DigestVector {
  current: MaterialDigests;
  cached: MaterialDigests;
  changed: boolean;
}
interface Vectors {
  digestsChanged: DigestVector[];
}

describe("F-W2-1 material digest parity", () => {
  it("matches every Rust digestsChanged vector", () => {
    const vectors = JSON.parse(
      readFileSync(new URL("../../packages/scraper/fixtures/math05-wave-vectors.json", import.meta.url), "utf8"),
    ) as Vectors;
    expect(vectors.digestsChanged.length).toBeGreaterThan(0);
    for (const v of vectors.digestsChanged) {
      expect({ current: v.current, cached: v.cached, actual: materialDigestsChanged(v.current, v.cached) }).toEqual({
        current: v.current,
        cached: v.cached,
        actual: v.changed,
      });
    }
  });
});
