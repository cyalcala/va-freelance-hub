import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  concentrationAllowance,
  concentrationStatus,
  parseMath08ConcentrationMode,
  shareExceeds,
  shareRoom,
} from "./math08-concentration";

interface ShareExceedsVector {
  count: number;
  total: number;
  num: number;
  den: number;
  expected: boolean;
}

interface ConcentrationStatusVector {
  top: number;
  total: number;
  num: number;
  den: number;
  expected: "UNKNOWN" | "OK" | "BREACH";
}

interface ShareRoomVector {
  current: number;
  total: number;
  num: number;
  den: number;
  ready: number;
  expected: number;
}

interface ConcentrationAllowanceVector {
  sourceNow: number;
  familyNow: number;
  total: number;
  ready: number;
  allowed: number;
  status: "UNKNOWN" | "ALLOWED" | "BLOCKED";
}

interface Math08Vectors {
  shareExceeds: ShareExceedsVector[];
  concentrationStatus: ConcentrationStatusVector[];
  shareRoom: ShareRoomVector[];
  concentrationAllowance: ConcentrationAllowanceVector[];
}

const vectors = JSON.parse(
  readFileSync(join(import.meta.dir, "fixtures", "math08-vectors.json"), "utf8"),
) as Math08Vectors;

describe("MATH-08 parity with concentration.rs vectors", () => {
  it("shareExceeds matches every emitted vector", () => {
    for (const vector of vectors.shareExceeds) {
      expect(shareExceeds(vector.count, vector.total, vector.num, vector.den)).toBe(vector.expected);
    }
  });

  it("concentrationStatus matches every emitted vector", () => {
    for (const vector of vectors.concentrationStatus) {
      expect(concentrationStatus(vector.top, vector.total, vector.num, vector.den)).toBe(vector.expected);
    }
  });

  it("shareRoom matches every emitted vector", () => {
    for (const vector of vectors.shareRoom) {
      expect(shareRoom(vector.current, vector.total, vector.num, vector.den, vector.ready)).toBe(vector.expected);
    }
  });

  it("concentrationAllowance matches every emitted vector", () => {
    for (const vector of vectors.concentrationAllowance) {
      expect(concentrationAllowance(vector.sourceNow, vector.familyNow, vector.total, vector.ready)).toEqual({
        allowed: vector.allowed,
        status: vector.status,
      });
    }
  });
});

describe("MATH-08 Rust unit fixtures", () => {
  it("status_fixtures", () => {
    expect(concentrationStatus(0, 0, 1, 4)).toBe("UNKNOWN");
    expect(concentrationStatus(25, 100, 1, 4)).toBe("OK");
    expect(concentrationStatus(26, 100, 1, 4)).toBe("BREACH");
    expect(concentrationStatus(40, 100, 2, 5)).toBe("OK");
    expect(concentrationStatus(41, 100, 2, 5)).toBe("BREACH");
    expect(concentrationStatus(740, 1000, 2, 5)).toBe("BREACH");
  });

  it("allowance_respects_both_ceilings", () => {
    expect(concentrationAllowance(0, 0, 50, 7)).toEqual({ allowed: 7, status: "UNKNOWN" });
    expect(concentrationAllowance(50, 50, 100, 10)).toEqual({ allowed: 0, status: "BLOCKED" });
    const allowance = concentrationAllowance(10, 30, 100, 1000);
    expect(allowance.status).toBe("ALLOWED");
    expect((10 + allowance.allowed) * 4).toBeLessThanOrEqual(100 + allowance.allowed);
    expect((30 + allowance.allowed) * 5).toBeLessThanOrEqual(2 * (100 + allowance.allowed));
  });
});

describe("MATH-08 exact room invariants", () => {
  it("shareRoom is exact and maximal", () => {
    for (let total = 0; total < 220; total += 1) {
      for (let current = 0; current <= total; current += 1) {
        for (const [num, den] of [[1, 4], [2, 5]]) {
          const room = shareRoom(current, total, num, den, Number.MAX_SAFE_INTEGER);
          if (current * den <= num * total) {
            expect((current + room) * den).toBeLessThanOrEqual(num * (total + room));
            expect((current + room + 1) * den).toBeGreaterThan(num * (total + room + 1));
          } else {
            expect(room).toBe(0);
          }
        }
      }
    }
  });
});

describe("parseMath08ConcentrationMode", () => {
  it("accepts only exact trimmed lower-case shadow / enforce", () => {
    expect(parseMath08ConcentrationMode("shadow")).toBe("shadow");
    expect(parseMath08ConcentrationMode("  SHADOW\t")).toBe("shadow");
    expect(parseMath08ConcentrationMode("enforce")).toBe("enforce");
    expect(parseMath08ConcentrationMode(" Enforce\n")).toBe("enforce");
    expect(parseMath08ConcentrationMode("on")).toBe("off");
    expect(parseMath08ConcentrationMode("")).toBe("off");
    expect(parseMath08ConcentrationMode("  ")).toBe("off");
    expect(parseMath08ConcentrationMode(null)).toBe("off");
    expect(parseMath08ConcentrationMode(undefined)).toBe("off");
    expect(parseMath08ConcentrationMode(1)).toBe("off");
    expect(parseMath08ConcentrationMode({})).toBe("off");
  });
});
