// Parity: the dispatcher's host-hold helper must reproduce every applicable
// MATH-04 host_hold vector emitted by the proved Rust reference.
import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { MATH04_MAX_ISO_MS } from "./math04-polling";
import { computeShadowHostHold } from "./shadow-dispatcher";

interface HostHoldVector {
  limitedMs: number;
  retryAtMs: number | null;
  cadenceMinMs: number;
  expected: number | null;
}

const vectors: { hostHoldMs: HostHoldVector[] } = JSON.parse(
  readFileSync(new URL("./fixtures/math04-vectors.json", import.meta.url), "utf8"),
);

function isValidInstant(value: number | null): value is number {
  return value !== null
    && Number.isSafeInteger(value)
    && value >= 0
    && value <= MATH04_MAX_ISO_MS;
}

describe("computeShadowHostHold MATH-04 parity", () => {
  it("reproduces host_hold for every applicable vector", () => {
    let checked = 0;
    for (const v of vectors.hostHoldMs) {
      if (!isValidInstant(v.limitedMs) || !isValidInstant(v.expected)) continue;
      if (v.cadenceMinMs % 60_000 !== 0) continue;
      if (v.retryAtMs !== null) {
        const delta = v.retryAtMs - v.limitedMs;
        if (v.retryAtMs < v.limitedMs || delta % 1000 !== 0) continue;
      }
      const limitedAt = new Date(v.limitedMs).toISOString();
      const retryAfterHeader = v.retryAtMs === null
        ? null
        : String((v.retryAtMs - v.limitedMs) / 1000);
      const result = computeShadowHostHold(
        limitedAt,
        retryAfterHeader,
        v.cadenceMinMs / 60_000,
      );
      expect({
        limitedMs: v.limitedMs,
        retryAtMs: v.retryAtMs,
        cadenceMinMs: v.cadenceMinMs,
        actual: Date.parse(result.nextEligibleAt),
      }).toEqual({
        limitedMs: v.limitedMs,
        retryAtMs: v.retryAtMs,
        cadenceMinMs: v.cadenceMinMs,
        actual: v.expected,
      });
      checked += 1;
    }
    // 10 of the 15 Rust vectors are representable as an ISO limit + delay-seconds header.
    expect(checked).toBe(10);
  });
});
