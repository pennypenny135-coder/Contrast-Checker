import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  evaluateWcag,
  formatRatio,
  hexToRgb,
  normalizeHex,
  overallGrade,
  suggestForeground,
} from "./contrast";

describe("normalizeHex", () => {
  it("expands 3-digit codes and adds #", () => {
    expect(normalizeHex("fff")).toBe("#FFFFFF");
    expect(normalizeHex("#abc")).toBe("#AABBCC");
    expect(normalizeHex(" 1a2b3c ")).toBe("#1A2B3C");
  });
  it("rejects invalid input", () => {
    expect(normalizeHex("")).toBeNull();
    expect(normalizeHex("#ggg")).toBeNull();
    expect(normalizeHex("#12345")).toBeNull();
    expect(hexToRgb("zzz")).toBeNull();
  });
});

describe("contrastRatio", () => {
  it("black on white is 21:1", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 10);
    expect(formatRatio(contrastRatio("#000", "#fff")!)).toBe("21.00:1");
  });
  it("identical colors are 1:1", () => {
    expect(contrastRatio("#336699", "#336699")).toBe(1);
  });
  it("is symmetric", () => {
    expect(contrastRatio("#111827", "#FFFFFF")).toBeCloseTo(contrastRatio("#FFFFFF", "#111827")!, 10);
  });
  it("matches a known value (#777 on white ≈ 4.48)", () => {
    expect(contrastRatio("#777777", "#FFFFFF")!).toBeCloseTo(4.48, 2);
  });
  it("returns null for invalid colors", () => {
    expect(contrastRatio("nope", "#fff")).toBeNull();
  });
});

describe("evaluateWcag boundaries", () => {
  it("3.0 boundary", () => {
    expect(evaluateWcag(3).aaLarge).toBe(true);
    expect(evaluateWcag(2.999).aaLarge).toBe(false);
  });
  it("4.5 boundary", () => {
    const pass = evaluateWcag(4.5);
    expect(pass.aaNormal).toBe(true);
    expect(pass.aaaLarge).toBe(true);
    const fail = evaluateWcag(4.499);
    expect(fail.aaNormal).toBe(false);
    expect(fail.aaaLarge).toBe(false);
    expect(fail.aaLarge).toBe(true);
  });
  it("7.0 boundary", () => {
    expect(evaluateWcag(7).aaaNormal).toBe(true);
    expect(evaluateWcag(6.999).aaaNormal).toBe(false);
  });
  it("overall grade", () => {
    expect(overallGrade(1)).toBe("Fail");
    expect(overallGrade(3)).toBe("AA Large");
    expect(overallGrade(4.5)).toBe("AA");
    expect(overallGrade(7)).toBe("AAA");
  });
  it("display never rounds a failing ratio up to the threshold", () => {
    expect(formatRatio(4.499)).toBe("4.49:1");
  });
});

describe("suggestForeground", () => {
  it("returns the same color when it already passes", () => {
    expect(suggestForeground("#111827", "#FFFFFF")).toBe("#111827");
  });
  it("fixes a failing pair to at least 4.5:1", () => {
    const fixed = suggestForeground("#999999", "#FFFFFF");
    expect(fixed).not.toBeNull();
    expect(contrastRatio(fixed!, "#FFFFFF")!).toBeGreaterThanOrEqual(4.5);
  });
  it("works on dark backgrounds and mid-tones", () => {
    for (const [fg, bg] of [
      ["#444444", "#222222"],
      ["#808080", "#777777"],
      ["#ff0000", "#ff3333"],
    ]) {
      const fixed = suggestForeground(fg, bg)!;
      expect(contrastRatio(fixed, bg)!).toBeGreaterThanOrEqual(4.5);
    }
  });
  it("returns null for invalid input", () => {
    expect(suggestForeground("x", "#fff")).toBeNull();
  });
});
