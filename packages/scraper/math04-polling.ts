// MATH-04 arrival-aware polling and host backoff, exact integer milliseconds.
//
// Proved reference: crates/vfh-math-core/src/polling.rs
// (`retry_after_seconds_instant`, `next_eligible_ms`, `poll_interval_ms`,
// `DEFAULT_HOST_COOLDOWN_MS`) and `MAX_ISO_MS` from
// crates/vfh-math-core/src/calendar.rs. This module is a faithful port: pure
// functions only, no I/O, no imports from apps/web.

export const MATH04_MAX_ISO_MS = 253402300799999;
export const MATH04_DEFAULT_HOST_COOLDOWN_MS = 86400000;

function isNonNegativeSafeInteger(value: number): boolean {
  return Number.isSafeInteger(value) && value >= 0;
}

/**
 * RFC 9110 Retry-After delay-seconds branch: `max(received, received + s*1000)`
 * with the same ISO-range rejection as the Rust `retry_after_seconds_instant`.
 * Non-negative safe-integer inputs are required; anything else returns null.
 */
export function retryAfterSecondsInstant(receivedMs: number, seconds: number): number | null {
  if (!isNonNegativeSafeInteger(receivedMs) || !isNonNegativeSafeInteger(seconds)) {
    return null;
  }
  if (receivedMs > MATH04_MAX_ISO_MS) {
    return null;
  }
  if (seconds > Math.floor((MATH04_MAX_ISO_MS - receivedMs) / 1000)) {
    return null;
  }
  return receivedMs + seconds * 1000;
}

/**
 * Next eligible probe instant after a rate limit at `limitedMs`. Null only when
 * `limitedMs` is past the ISO range. A Retry-After strictly later than the
 * limit instant wins; otherwise the 24h default host cooldown applies.
 */
export function nextEligibleMs(limitedMs: number, retryAtMs: number | null): number | null {
  if (!isNonNegativeSafeInteger(limitedMs)) {
    return null;
  }
  if (retryAtMs !== null && !isNonNegativeSafeInteger(retryAtMs)) {
    return null;
  }
  if (limitedMs > MATH04_MAX_ISO_MS) {
    return null;
  }
  if (retryAtMs !== null && retryAtMs > limitedMs) {
    return retryAtMs;
  }
  return limitedMs + MATH04_DEFAULT_HOST_COOLDOWN_MS;
}

/**
 * Authoritative host hold after a rate limit at `limitedMs`:
 * `max(limited + max(DAY, cadenceMinMs), retryAtMs)`. A Retry-After may only
 * extend the hold, never shorten it below the daily cadence floor. Null when
 * `limitedMs` or the floor instant is past the ISO range, or when any input is
 * not a non-negative safe integer.
 */
export function hostHoldMs(
  limitedMs: number,
  retryAtMs: number | null,
  cadenceMinMs: number,
): number | null {
  if (!isNonNegativeSafeInteger(limitedMs)) {
    return null;
  }
  if (retryAtMs !== null && !isNonNegativeSafeInteger(retryAtMs)) {
    return null;
  }
  if (!isNonNegativeSafeInteger(cadenceMinMs)) {
    return null;
  }
  if (limitedMs > MATH04_MAX_ISO_MS) {
    return null;
  }
  const hold = cadenceMinMs > MATH04_DEFAULT_HOST_COOLDOWN_MS
    ? cadenceMinMs
    : MATH04_DEFAULT_HOST_COOLDOWN_MS;
  if (hold > MATH04_MAX_ISO_MS - limitedMs) {
    return null;
  }
  const base = limitedMs + hold;
  return retryAtMs !== null && retryAtMs > base ? retryAtMs : base;
}

/**
 * `clamp(min_ms * (1 + consecutive_empty), min_ms, max_ms)`. When the envelope is
 * inverted (`min_ms > max_ms`) the stricter `max_ms` wins. The product is
 * computed with BigInt so it can never lose precision.
 */
export function pollIntervalMs(minMs: number, maxMs: number, consecutiveEmpty: number): number {
  if (minMs >= maxMs) {
    return maxMs;
  }
  const stretched = BigInt(minMs) * (BigInt(consecutiveEmpty) + 1n);
  return stretched >= BigInt(maxMs) ? maxMs : Number(stretched);
}

export type Math04BackoffMode = "off" | "shadow";

/** Only the exact token `shadow` (case-insensitive, trimmed) enables shadow. */
export function parseMath04BackoffMode(raw: unknown): Math04BackoffMode {
  return String(raw).trim().toLowerCase() === "shadow" ? "shadow" : "off";
}
