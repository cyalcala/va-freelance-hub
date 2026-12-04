// MATH-09 content-hash input encodings.
//
// Proved reference: crates/vfh-math-core/src/content_hash.rs.
//
// F-W2-2: the live `toContentHash` hashes `title + "::" + url` without a length
// prefix, so `("A", "B::C")` and `("A::B", "C")` collide. This module keeps v1
// byte-identical to the live scheme and adds the length-prefixed v2 encoding.
// Nothing here is wired into a writer; D1 continues to store v1 rows.

import { toContentHash } from "./contentHash";

/** ASCII prefix that marks a v2 digest. v1 digests are exactly 16 hex chars. */
export const V2_PREFIX = "v2:";

export const CONTENT_HASH_SCHEME_V1 = "v1-utf16-colon-concat-cyrb53";
export const CONTENT_HASH_SCHEME_V2 = "v2-utf8-u32be-length-prefixed-cyrb53";

function cyrb53Finish(h1: number, h2: number): string {
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return ((h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0")).slice(0, 16);
}

/** Live TypeScript `toContentHash(title, url)`, preserved as the v1 scheme. */
export function contentHashV1(title: string, url: string): string {
  return toContentHash(title, url);
}

/**
 * cyrb53 over raw bytes (each byte mixed as a code unit 0..=255), matching the
 * Rust `hash_bytes` used by the v2 scheme.
 */
export function hashBytes(bytes: Uint8Array): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < bytes.length; i++) {
    const ch = bytes[i]!;
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  return cyrb53Finish(h1, h2);
}

/**
 * v2 input encoding: `u32be(len(title)) || title || u32be(len(url)) || url`
 * over UTF-8 bytes. Returns null only if a component length overflows u32.
 */
export function encodeV2Bytes(title: string, url: string): Uint8Array | null {
  const encoder = new TextEncoder();
  const titleBytes = encoder.encode(title);
  const urlBytes = encoder.encode(url);
  if (titleBytes.length > 0xffffffff || urlBytes.length > 0xffffffff) {
    return null;
  }
  const out = new Uint8Array(8 + titleBytes.length + urlBytes.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, titleBytes.length, false);
  out.set(titleBytes, 4);
  const urlLengthOffset = 4 + titleBytes.length;
  view.setUint32(urlLengthOffset, urlBytes.length, false);
  out.set(urlBytes, urlLengthOffset + 4);
  return out;
}

/** Length-prefixed v2 hash. Display is `"v2:" + 16 hex chars`, or null on overflow. */
export function contentHashV2(title: string, url: string): string | null {
  const encoded = encodeV2Bytes(title, url);
  if (encoded === null) {
    return null;
  }
  return V2_PREFIX + hashBytes(encoded);
}
