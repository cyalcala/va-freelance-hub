// MATH-09 content-hash v1/v2 parity and F-W2-2 regression tests.
//
// The proved reference is crates/vfh-math-core/src/content_hash.rs. The JSON
// fixture is emitted by crates/vfh-math-core/examples/emit_math05_wave_vectors.rs
// and run by the supervisor; this test never re-derives the Rust values.
import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import {
  contentHashV1,
  contentHashV2,
  encodeV2Bytes,
  hashBytes,
} from "./math09-content-hash";
import { toContentHash } from "./contentHash";

interface ContentHashVector {
  title: string;
  url: string;
  v1: string;
  v2: string | null;
}
interface Vectors {
  contentHash: ContentHashVector[];
}

function loadVectors(): Vectors {
  return JSON.parse(
    readFileSync(new URL("./fixtures/math05-wave-vectors.json", import.meta.url), "utf8"),
  ) as Vectors;
}

describe("MATH-09 Rust fixture parity", () => {
  it("contentHashV1 and contentHashV2 match every contentHash vector", () => {
    const vectors = loadVectors();
    expect(vectors.contentHash.length).toBeGreaterThan(0);
    for (const v of vectors.contentHash) {
      expect({
        title: v.title,
        url: v.url,
        v1: contentHashV1(v.title, v.url),
        v2: contentHashV2(v.title, v.url),
      }).toEqual({
        title: v.title,
        url: v.url,
        v1: v.v1,
        v2: v.v2,
      });
    }
  });
});

describe("MATH-09 v1 compatibility", () => {
  it("delegates to the live toContentHash", () => {
    const pairs: Array<[string, string]> = [
      ["Virtual Assistant — Remote", "https://example.invalid/jobs/1"],
      ["A", "B::C"],
      ["", ""],
      ["ñandú 日本", "https://x.test/é"],
    ];
    for (const [title, url] of pairs) {
      expect(contentHashV1(title, url)).toBe(toContentHash(title, url));
      expect(contentHashV1(title, url)).toMatch(/^[0-9a-f]{16}$/);
    }
  });
});

describe("F-W2-2 delimiter alias", () => {
  it("v1 aliases on the unencoded :: split while v2 does not", () => {
    const left = contentHashV1("A", "B::C");
    const right = contentHashV1("A::B", "C");
    expect(left).toBe(right);
    expect(left).toBe("5e24bcea38eadbb7");

    const v2Left = contentHashV2("A", "B::C");
    const v2Right = contentHashV2("A::B", "C");
    expect(v2Left).not.toBeNull();
    expect(v2Right).not.toBeNull();
    expect(v2Left).not.toBe(v2Right);
  });
});

describe("MATH-09 v2 shape", () => {
  it("always has the v2: prefix and 19 characters", () => {
    for (const [title, url] of [
      ["", ""],
      ["A", "B"],
      ["ñandú 日本", "https://x.test/é"],
      ["emoji 🚀", "u"],
    ] as Array<[string, string]>) {
      const digest = contentHashV2(title, url);
      expect(digest).not.toBeNull();
      expect(digest!.startsWith("v2:")).toBe(true);
      expect(digest!.length).toBe(19);
      expect(digest!.slice(3)).toMatch(/^[0-9a-f]{16}$/);
    }
  });
});

describe("MATH-09 encodings", () => {
  it("hashBytes is cyrb53 over raw bytes as 16 hex chars", () => {
    expect(hashBytes(new Uint8Array([]))).toBe("1aee8d83488bdcb8");
    expect(hashBytes(new TextEncoder().encode("hello"))).toBe("63cd7226bfb06f3a");
    expect(hashBytes(new TextEncoder().encode("A"))).toBe("f46a017db3afc47f");
  });

  it("encodeV2Bytes writes u32 BE length prefixes around raw UTF-8", () => {
    const title = "hello";
    const url = "https://example.invalid/x";
    const bytes = encodeV2Bytes(title, url);
    expect(bytes).not.toBeNull();
    const t = new TextEncoder().encode(title);
    const u = new TextEncoder().encode(url);
    expect(bytes!.length).toBe(8 + t.length + u.length);
    const view = new DataView(bytes!.buffer, bytes!.byteOffset, bytes!.byteLength);
    expect(view.getUint32(0, false)).toBe(t.length);
    expect(bytes!.slice(4, 4 + t.length)).toEqual(t);
    expect(view.getUint32(4 + t.length, false)).toBe(u.length);
    expect(bytes!.slice(8 + t.length)).toEqual(u);
  });

  it("encodeV2Bytes distinguishes the F-W2-2 alias at the byte level", () => {
    const left = encodeV2Bytes("A", "B::C");
    const right = encodeV2Bytes("A::B", "C");
    expect(left).not.toBeNull();
    expect(right).not.toBeNull();
    expect(Array.from(left!)).not.toEqual(Array.from(right!));
  });
});
