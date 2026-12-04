// MATH-04 shadow wiring: proves the shadow plan is pure observation and never
// changes the SRC-4D deferred/backoff decisions.
import { describe, expect, it } from "bun:test";
import {
  CADENCE_GROUP_BACKOFF_BASE_MINUTES,
  planCadenceGroupTurns,
} from "../src/pages/api/cron/scrape";
import { sources as staticSources } from "@va-hub/scraper";
import type { Math04BackoffMode } from "@va-hub/scraper/math04-polling";

const ADMIN = "jobicy-admin-support-apac";
const SUPPORTING = "jobicy-supporting-apac";
const T0 = "2026-08-23T00:00:00.000Z";
const TEN_HOURS_AGO = "2026-08-22T14:00:00.000Z";
const NINE_POINT_FIVE_HOURS_AGO = "2026-08-22T14:30:00.000Z";
const TWO_HOURS_AGO = "2026-08-22T22:00:00.000Z";

function state(lastAttemptAt: string | null): { lastAttemptAt: string | null } {
  return { lastAttemptAt };
}

function plan(
  states: Record<string, { lastAttemptAt: string | null }>,
  attemptErrors: Record<string, Array<string | null>> = {},
  math04Mode?: Math04BackoffMode,
) {
  return planCadenceGroupTurns({
    sources: staticSources,
    states: new Map(Object.entries(states)),
    attemptErrorsBySourceId: new Map(Object.entries(attemptErrors)),
    observedAt: T0,
    math04Mode,
  });
}

describe("MATH-04 shadow wiring", () => {
  it("defaults to off with an empty shadow and the same decisions as before", () => {
    const states = {
      [ADMIN]: state(TWO_HOURS_AGO),
      [SUPPORTING]: state(TEN_HOURS_AGO),
    };
    const errors = { [ADMIN]: ["HTTP 429", "HTTP 429"] };

    const byDefault = plan(states, errors);
    const explicitlyOff = plan(states, errors, "off");

    expect(byDefault.math04Shadow).toEqual([]);
    expect(explicitlyOff.math04Shadow).toEqual([]);
    expect([...byDefault.deferred.entries()]).toEqual([...explicitlyOff.deferred.entries()]);
    expect([...byDefault.backoffMinutes.entries()]).toEqual([...explicitlyOff.backoffMinutes.entries()]);
    expect(byDefault.backoffMinutes.get(ADMIN)).toBe(CADENCE_GROUP_BACKOFF_BASE_MINUTES * 2);
  });

  it("compares the current 429 interval against the 24h MATH-04 cooldown", () => {
    const result = plan(
      {
        [ADMIN]: state(TWO_HOURS_AGO),
        [SUPPORTING]: state(TEN_HOURS_AGO),
      },
      { [ADMIN]: ["HTTP 429", "HTTP 429"] },
      "shadow",
    );

    expect(result.math04Shadow).toHaveLength(1);
    const entry = result.math04Shadow[0];
    expect(entry.sourceId).toBe(ADMIN);
    expect(entry.consecutive429s).toBe(2);
    // 60-minute minimum interval + 2x-429 backoff (30m * 2 = 60m) = +120m.
    expect(entry.currentNextAllowedAt).toBe(
      new Date(Date.parse(TWO_HOURS_AGO) + (60 + 60) * 60_000).toISOString(),
    );
    expect(entry.math04NextEligibleAt).toBe(
      new Date(Date.parse(TWO_HOURS_AGO) + 24 * 60 * 60_000).toISOString(),
    );
    expect(entry.agree).toBe(false);
  });

  it("never changes deferred or backoffMinutes when shadow is enabled", () => {
    const states = {
      [ADMIN]: state(NINE_POINT_FIVE_HOURS_AGO),
      [SUPPORTING]: state(TEN_HOURS_AGO),
    };
    const errors = {
      [ADMIN]: ["HTTP 429"],
      [SUPPORTING]: ["HTTP 429", "HTTP 429", "HTTP 429"],
    };

    const off = plan(states, errors, "off");
    const shadow = plan(states, errors, "shadow");

    expect([...shadow.deferred.entries()]).toEqual([...off.deferred.entries()]);
    expect([...shadow.backoffMinutes.entries()]).toEqual([...off.backoffMinutes.entries()]);
    expect(shadow.math04Shadow.length).toBe(2);
  });
});
