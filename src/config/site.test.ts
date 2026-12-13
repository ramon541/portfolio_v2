import { afterEach, describe, expect, it } from "vitest";

import {
  LOCAL_SITE_URL,
  absoluteUrl,
  getSiteUrl,
  isSiteUrlConfigured,
  parseSiteUrl,
} from "@/config/site";

describe("parseSiteUrl", () => {
  it("accepts https production origins", () => {
    expect(parseSiteUrl("https://example.com")).toBe("https://example.com");
    expect(parseSiteUrl("https://example.com/")).toBe("https://example.com");
    expect(parseSiteUrl("https://example.com/portfolio")).toBe(
      "https://example.com/portfolio",
    );
  });

  it("accepts localhost http for smoke", () => {
    expect(parseSiteUrl("http://localhost:3000")).toBe("http://localhost:3000");
    expect(parseSiteUrl("http://127.0.0.1:3000")).toBe("http://127.0.0.1:3000");
  });

  it("rejects Lovable preview / id-preview hosts", () => {
    expect(
      parseSiteUrl(
        "https://id-preview--cd23562f-96e5-4679-b5cb-da6622de5e54.lovable.app",
      ),
    ).toBeNull();
    expect(parseSiteUrl("https://cd23562f.lovable.app")).toBeNull();
    expect(parseSiteUrl("https://foo.lovable.dev")).toBeNull();
  });

  it("rejects http non-local, credentials, and surrounding whitespace", () => {
    expect(parseSiteUrl("http://example.com")).toBeNull();
    expect(parseSiteUrl("https://user:pass@example.com")).toBeNull();
    expect(parseSiteUrl(" https://example.com")).toBeNull();
    expect(parseSiteUrl("")).toBeNull();
    expect(parseSiteUrl(null)).toBeNull();
  });
});

describe("getSiteUrl / isSiteUrlConfigured", () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = original;
    }
  });

  it("falls back to localhost when unset", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getSiteUrl()).toBe(LOCAL_SITE_URL);
    expect(isSiteUrlConfigured()).toBe(false);
  });

  it("uses validated env origin", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    expect(getSiteUrl()).toBe("https://example.com");
    expect(isSiteUrlConfigured()).toBe(true);
  });

  it("rejects preview env and falls back", () => {
    process.env.NEXT_PUBLIC_SITE_URL =
      "https://id-preview--cd23562f-96e5-4679-b5cb-da6622de5e54.lovable.app";
    expect(getSiteUrl()).toBe(LOCAL_SITE_URL);
    expect(isSiteUrlConfigured()).toBe(false);
  });
});

describe("absoluteUrl", () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = original;
    }
  });

  it("joins pathname to configured origin", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    expect(absoluteUrl("/")).toBe("https://example.com/");
    expect(absoluteUrl("/en")).toBe("https://example.com/en");
    expect(absoluteUrl("pt/projects/lms-evolog")).toBe(
      "https://example.com/pt/projects/lms-evolog",
    );
  });
});
