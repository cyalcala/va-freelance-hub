// MATH-05 exact Wilson floor parity + invariant tests.
//
// The proved reference is crates/vfh-math-core/src/qualification.rs. The JSON
// fixture is emitted by crates/vfh-math-core/examples/emit_math05_wave_vectors.rs
// and run by the supervisor; this test never re-derives the Rust values.
import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import {
  mathClearedExact,
  parseMath05WilsonMode,
  wilsonLowerAtLeast,
} from "./math05-wilson";
import { wilsonLowerBound } from "../../scripts/lake/auto-publish-policy";

interface WilsonVector {
  s: number;
  n: number;
  cleared: boolean;
}
interface WilsonRawVector {
  s: number;
  n: number;
  a: number;
  b: number;
  c: number;
  d: number;
  cleared: boolean;
}
interface Vectors {
  wilson: WilsonVector[];
  wilsonRaw: WilsonRawVector[];
}

function loadVectors(): Vectors {
  return JSON.parse(
    readFileSync(new URL("./fixtures/math05-wave-vectors.json", import.meta.url), "utf8"),
  ) as Vectors;
}

describe("MATH-05 Rust fixture parity", () => {
  it("mathClearedExact matches every wilson vector", () => {
    const vectors = loadVectors();
    expect(vectors.wilson.length).toBeGreaterThan(0);
    for (const v of vectors.wilson) {
      expect({ s: v.s, n: v.n, actual: mathClearedExact(v.s, v.n) }).toEqual({
        s: v.s,
        n: v.n,
        actual: v.cleared,
      });
    }
  });

  it("wilsonLowerAtLeast matches every wilsonRaw vector", () => {
    const vectors = loadVectors();
    expect(vectors.wilsonRaw.length).toBeGreaterThan(0);
    for (const v of vectors.wilsonRaw) {
      expect({
        s: v.s,
        n: v.n,
        a: v.a,
        b: v.b,
        c: v.c,
        d: v.d,
        actual: wilsonLowerAtLeast(v.s, v.n, v.a, v.b, v.c, v.d),
      }).toEqual({
        s: v.s,
        n: v.n,
        a: v.a,
        b: v.b,
        c: v.c,
        d: v.d,
        actual: v.cleared,
      });
    }
  });
});

describe("MATH-05 Rust unit fixtures", () => {
  it("matches the qualification.rs edge cases exactly", () => {
    // n == 0 and s > n are the TypeScript null cases.
    expect(wilsonLowerAtLeast(1, 0, 1, 5, 2401, 625)).toBe(false);
    expect(wilsonLowerAtLeast(3, 2, 1, 5, 2401, 625)).toBe(false);
    // A full sample at the u32 maximum clears.
    expect(wilsonLowerAtLeast(4294967295, 4294967295, 1, 5, 2401, 625)).toBe(true);
    // a == 0 makes the RHS zero, so the comparison holds for any s <= n.
    expect(wilsonLowerAtLeast(0, 10, 0, 5, 2401, 625)).toBe(true);
    // Invalid floor (b == 0, a >= b, d == 0) is false.
    expect(wilsonLowerAtLeast(5, 10, 1, 0, 2401, 625)).toBe(false);
    expect(wilsonLowerAtLeast(5, 10, 5, 5, 2401, 625)).toBe(false);
    expect(wilsonLowerAtLeast(5, 10, 1, 5, 2401, 0)).toBe(false);
    // s < n * a/b is false before the squared comparison.
    expect(wilsonLowerAtLeast(1, 10, 1, 5, 2401, 625)).toBe(false);
  });

  it("mathClearedExact uses s = min(qualified, total)", () => {
    expect(mathClearedExact(4294967295, 4294967295)).toBe(true);
    expect(mathClearedExact(100, 50)).toBe(true);
    expect(mathClearedExact(0, 0)).toBe(false);
    expect(mathClearedExact(1, 0)).toBe(false);
  });
});

describe("MATH-05 exact/float agreement", () => {
  it("agrees with the existing float Wilson lower bound away from the boundary", () => {
    let checked = 0;
    for (let n = 1; n <= 400; n++) {
      for (let s = 0; s <= n; s++) {
        const w = wilsonLowerBound(s, n);
        if (w === null) {
          expect(mathClearedExact(s, n)).toBe(false);
          continue;
        }
        if (Math.abs(w - 0.2) < 1e-9) continue;
        expect({ s, n, actual: mathClearedExact(s, n) }).toEqual({
          s,
          n,
          actual: w >= 0.2,
        });
        checked += 1;
      }
    }
    expect(checked).toBeGreaterThan(80_000);
  });
});

describe("parseMath05WilsonMode", () => {
  it("only accepts the exact trimmed lower-case tokens", () => {
    expect(parseMath05WilsonMode(undefined)).toBe("off");
    expect(parseMath05WilsonMode(null)).toBe("off");
    expect(parseMath05WilsonMode("")).toBe("off");
    expect(parseMath05WilsonMode("on")).toBe("off");
    expect(parseMath05WilsonMode("off")).toBe("off");
    expect(parseMath05WilsonMode("exact")).toBe("exact");
    expect(parseMath05WilsonMode(" EXACT ")).toBe("exact");
    expect(parseMath05WilsonMode("shadow")).toBe("shadow");
    expect(parseMath05WilsonMode(" Shadow ")).toBe("shadow");
    expect(parseMath05WilsonMode("shadows")).toBe("off");
  });
});
