import { describe, expect, it } from "vitest";

import {
  approvedHttps,
  indexingPolicy,
  isReview,
  portfolioPresentation,
  type PresentationMode,
} from "@/features/portfolio/presentation";

/**
 * Rules-parity tests for presentation mode (Lovable presentation.ts @ ba27f721…).
 * DEC-V2-011: default review; noindex in review; public → index,follow.
 */

describe("portfolioPresentation", () => {
  it("defaults to review mode (Lovable SSOT / DEC-V2-011)", () => {
    expect(portfolioPresentation.mode).toBe("review");
  });
});

describe("isReview", () => {
  it("is true for review and for the default portfolio mode", () => {
    expect(isReview("review")).toBe(true);
    expect(isReview()).toBe(true);
  });

  it("is false only for public mode", () => {
    expect(isReview("public")).toBe(false);
  });
});

describe("indexingPolicy", () => {
  const cases: Array<[PresentationMode, string]> = [
    ["review", "noindex, nofollow"],
    ["public", "index, follow"],
  ];

  it.each(cases)("%s → %s", (mode, expected) => {
    expect(indexingPolicy(mode)).toBe(expected);
  });

  it("uses portfolio default (review → noindex) when mode omitted", () => {
    expect(indexingPolicy()).toBe("noindex, nofollow");
  });
});

describe("approvedHttps", () => {
  it("accepts clean https URLs and rejects unsafe values", () => {
    expect(approvedHttps("https://example.com/path")).toBe(
      "https://example.com/path",
    );
    expect(approvedHttps("http://example.com")).toBeNull();
    expect(approvedHttps("https://user:pass@example.com")).toBeNull();
    expect(approvedHttps("https://localhost")).toBeNull();
    expect(approvedHttps(" not-trimmed ")).toBeNull();
    expect(approvedHttps(null)).toBeNull();
  });
});
