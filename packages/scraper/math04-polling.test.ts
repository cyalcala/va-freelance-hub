// MATH-04 parity + invariant tests.
//
// The proved reference is crates/vfh-math-core/src/polling.rs. The JSON fixture
// is emitted by crates/vfh-math-core/examples/emit_math04_vectors.rs and run by
// the supervisor; this test never re-derives the Rust values.
import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import {
  MATH04_DEFAULT_HOST_COOLDOWN_MS,
  MATH04_MAX_ISO_MS,
  hostHoldMs,
  nextEligibleMs,
  parseMath04BackoffMode,
  pollIntervalMs,
  retryAfterSecondsInstant,
} from "./math04-polling";

const MAX = MATH04_MAX_ISO_MS;
const DAY = MATH04_DEFAULT_HOST_COOLDOWN_MS;

interface RetryVector {
  receivedMs: number;
  seconds: number;
  expected: number | null;
}
interface NextVector {
  limitedMs: number;
  retryAtMs: number | null;
  expected: number | null;
}
interface PollVector {
  minMs: number;
  maxMs: number;
  consecutiveEmpty: number;
  expected: number;
}
interface HostHoldVector {
  limitedMs: number;
  retryAtMs: number | null;
  cadenceMinMs: number;
  expected: number | null;
}
interface Vectors {
  retryAfterSecondsInstant: RetryVector[];
  nextEligibleMs: NextVector[];
  pollIntervalMs: PollVector[];
  hostHoldMs: HostHoldVector[];
}

const vectors: Vectors = JSON.parse(
  readFileSync(new URL("./fixtures/math04-vectors.json", import.meta.url), "utf8"),
);

describe("MATH-04 constants", () => {
  it("matches the Rust MAX_ISO_MS and 24h default cooldown", () => {
    expect(MAX).toBe(253402300799999);
    expect(DAY).toBe(86400000);
  });
});

describe("MATH-04 Rust fixture parity", () => {
  it("retryAfterSecondsInstant matches every Rust vector", () => {
    expect(vectors.retryAfterSecondsInstant.length).toBeGreaterThan(0);
    for (const v of vectors.retryAfterSecondsInstant) {
      expect({
        receivedMs: v.receivedMs,
        seconds: v.seconds,
        actual: retryAfterSecondsInstant(v.receivedMs, v.seconds),
      }).toEqual({ receivedMs: v.receivedMs, seconds: v.seconds, actual: v.expected });
    }
  });

  it("nextEligibleMs matches every Rust vector", () => {
    expect(vectors.nextEligibleMs.length).toBeGreaterThan(0);
    for (const v of vectors.nextEligibleMs) {
      expect({
        limitedMs: v.limitedMs,
        retryAtMs: v.retryAtMs,
        actual: nextEligibleMs(v.limitedMs, v.retryAtMs),
      }).toEqual({ limitedMs: v.limitedMs, retryAtMs: v.retryAtMs, actual: v.expected });
    }
  });

  it("pollIntervalMs matches every Rust vector", () => {
    expect(vectors.pollIntervalMs.length).toBeGreaterThan(0);
    for (const v of vectors.pollIntervalMs) {
      expect({
        minMs: v.minMs,
        maxMs: v.maxMs,
        consecutiveEmpty: v.consecutiveEmpty,
        actual: pollIntervalMs(v.minMs, v.maxMs, v.consecutiveEmpty),
      }).toEqual({
        minMs: v.minMs,
        maxMs: v.maxMs,
        consecutiveEmpty: v.consecutiveEmpty,
        actual: v.expected,
      });
    }
  });

  it("hostHoldMs matches every Rust host_hold_ms vector", () => {
    expect(vectors.hostHoldMs.length).toBeGreaterThan(0);
    for (const v of vectors.hostHoldMs) {
      expect({
        limitedMs: v.limitedMs,
        retryAtMs: v.retryAtMs,
        cadenceMinMs: v.cadenceMinMs,
        actual: hostHoldMs(v.limitedMs, v.retryAtMs, v.cadenceMinMs),
      }).toEqual({
        limitedMs: v.limitedMs,
        retryAtMs: v.retryAtMs,
        cadenceMinMs: v.cadenceMinMs,
        actual: v.expected,
      });
    }
  });
});

describe("hostHoldMs proved invariants", () => {
  function mulberry32(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
    };
  }

  it("never undercuts nextEligibleMs for 2000 seeded safe inputs", () => {
    const nextRandom = mulberry32(0x4d415448);
    const span = MAX + 2 * DAY + 1;
    for (let i = 0; i < 2_000; i++) {
      const limitedMs = Math.floor(nextRandom() * span);
      const retryAtMs = nextRandom() < 0.5 ? null : Math.floor(nextRandom() * span);
      const cadenceMinMs = Math.floor(nextRandom() * (3 * DAY + 1));
      const hold = hostHoldMs(limitedMs, retryAtMs, cadenceMinMs);
      const next = nextEligibleMs(limitedMs, retryAtMs);
      if (hold !== null && next !== null) {
        expect(hold).toBeGreaterThanOrEqual(next);
      }
    }
  });

  it("rejects unsafe, negative or fractional inputs", () => {
    expect(hostHoldMs(-1, null, 0)).toBeNull();
    expect(hostHoldMs(0, -1, 0)).toBeNull();
    expect(hostHoldMs(0, null, -1)).toBeNull();
    expect(hostHoldMs(1.5, null, 0)).toBeNull();
    expect(hostHoldMs(0, 1.5, 0)).toBeNull();
    expect(hostHoldMs(0, null, 1.5)).toBeNull();
    expect(hostHoldMs(Number.MAX_SAFE_INTEGER + 1, null, 0)).toBeNull();
    expect(hostHoldMs(0, Number.MAX_SAFE_INTEGER + 1, 0)).toBeNull();
    expect(hostHoldMs(0, null, Number.MAX_SAFE_INTEGER + 1)).toBeNull();
  });
});

describe("pollIntervalMs proved invariants", () => {
  const envelopes: Array<[number, number]> = [
    [600_000, 3_600_000],
    [1, 2],
    [0, 1],
    [3_600_000, 3_600_000],
    [5, 3],
    [9_007_199_254_740_000, 9_007_199_254_740_991],
  ];
  const empties = [0, 1, 2, 5, 9, 100, 4_294_967_295];

  it("is monotone non-decreasing, bounded, and resets at zero empties", () => {
    for (const [minMs, maxMs] of envelopes) {
      let previous = -Infinity;
      for (const consecutiveEmpty of empties) {
        const value = pollIntervalMs(minMs, maxMs, consecutiveEmpty);
        expect(Number.isSafeInteger(value)).toBe(true);
        expect(value).toBeLessThanOrEqual(maxMs);
        expect(value).toBeGreaterThanOrEqual(Math.min(minMs, maxMs));
        expect(value).toBeGreaterThanOrEqual(previous);
        previous = value;
      }
      if (minMs < maxMs) {
        expect(pollIntervalMs(minMs, maxMs, 0)).toBe(minMs);
      }
    }
  });

  it("keeps giant products inside the envelope without precision loss", () => {
    expect(pollIntervalMs(9_007_199_254_740_000, 9_007_199_254_740_991, 100))
      .toBe(9_007_199_254_740_991);
    expect(pollIntervalMs(1, 9_007_199_254_740_991, 4_294_967_295))
      .toBe(4_294_967_296);
  });
});

describe("nextEligibleMs proved invariants", () => {
  const limitedValues = [0, 1, 10, MAX - DAY, MAX - 1, MAX, MAX + 1];
  const retryValues: Array<number | null> = [
    null,
    0,
    1,
    10,
    MAX - 1,
    MAX,
    MAX + 1,
    MAX + DAY,
  ];

  it("always progresses and never undercuts a strictly later Retry-After", () => {
    for (const limitedMs of limitedValues) {
      for (const retryAtMs of retryValues) {
        const result = nextEligibleMs(limitedMs, retryAtMs);
        if (limitedMs > MAX) {
          expect(result).toBeNull();
          continue;
        }
        expect(result).not.toBeNull();
        expect(result as number).toBeGreaterThan(limitedMs);
        if (retryAtMs !== null && retryAtMs > limitedMs) {
          expect(result as number).toBeGreaterThanOrEqual(retryAtMs);
        }
      }
    }
  });

  it("uses the 24h default whenever a Retry-After is absent, equal or earlier", () => {
    for (const limitedMs of [0, 10, MAX - 1, MAX]) {
      expect(nextEligibleMs(limitedMs, null)).toBe(limitedMs + DAY);
      expect(nextEligibleMs(limitedMs, limitedMs)).toBe(limitedMs + DAY);
      expect(nextEligibleMs(limitedMs, Math.max(0, limitedMs - 1))).toBe(limitedMs + DAY);
    }
  });
});

describe("retryAfterSecondsInstant inferred domain", () => {
  it("rejects unsafe, negative or fractional inputs", () => {
    expect(retryAfterSecondsInstant(-1, 0)).toBeNull();
    expect(retryAfterSecondsInstant(0, -1)).toBeNull();
    expect(retryAfterSecondsInstant(1.5, 0)).toBeNull();
    expect(retryAfterSecondsInstant(Number.MAX_SAFE_INTEGER + 1, 0)).toBeNull();
    expect(retryAfterSecondsInstant(0, Number.MAX_SAFE_INTEGER + 1)).toBeNull();
  });
});

describe("polling.rs unit-test fixtures", () => {
  it("retry_after_fixtures", () => {
    expect(retryAfterSecondsInstant(1_000, 0)).toBe(1_000);
    expect(retryAfterSecondsInstant(1_000, 120)).toBe(121_000);
    expect(retryAfterSecondsInstant(MAX, 0)).toBe(MAX);
    expect(retryAfterSecondsInstant(MAX, 1)).toBeNull();
    expect(retryAfterSecondsInstant(MAX - 999, 1)).toBeNull();
    expect(retryAfterSecondsInstant(MAX - 1_000, 1)).toBe(MAX);
    // u64::MAX is not a JS safe integer, so both already-None Rust cases stay null.
    expect(retryAfterSecondsInstant(18_446_744_073_709_551_615, 0)).toBeNull();
    expect(retryAfterSecondsInstant(0, 18_446_744_073_709_551_615)).toBeNull();
  });

  it("cooldown_and_interval", () => {
    expect(nextEligibleMs(10, 50)).toBe(50);
    expect(nextEligibleMs(10, 5)).toBe(10 + DAY);
    expect(nextEligibleMs(10, null)).toBe(10 + DAY);
    expect(pollIntervalMs(600_000, 3_600_000, 0)).toBe(600_000);
    expect(pollIntervalMs(600_000, 3_600_000, 2)).toBe(1_800_000);
    expect(pollIntervalMs(600_000, 3_600_000, 9)).toBe(3_600_000);
    expect(pollIntervalMs(5, 3, 0)).toBe(3);
  });
});

describe("parseMath04BackoffMode", () => {
  it("defaults to off for anything that is not exactly shadow", () => {
    expect(parseMath04BackoffMode(undefined)).toBe("off");
    expect(parseMath04BackoffMode("")).toBe("off");
    expect(parseMath04BackoffMode("on")).toBe("off");
    expect(parseMath04BackoffMode("true")).toBe("off");
    expect(parseMath04BackoffMode("shadow")).toBe("shadow");
    expect(parseMath04BackoffMode("SHADOW ")).toBe("shadow");
    expect(parseMath04BackoffMode(" Shadow ")).toBe("shadow");
  });
});
