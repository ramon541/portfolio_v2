import { describe, expect, it } from "vitest";

import {
  buildWhatsAppUrl,
  contactEnvKeys,
  contactHref,
  contactPermissions,
  getContactHref,
  whatsAppMessages,
} from "@/features/portfolio/contacts";
import { approvedHttps } from "@/features/portfolio/presentation";

/**
 * Rules-parity tests for contacts helpers.
 * Fixtures are synthetic (example / RFC placeholders) — never real professional channels.
 */

describe("contactEnvKeys", () => {
  it("maps every channel to a NEXT_PUBLIC_* env key", () => {
    expect(contactEnvKeys).toEqual({
      whatsapp: "NEXT_PUBLIC_WHATSAPP_E164",
      linkedin: "NEXT_PUBLIC_LINKEDIN_URL",
      github: "NEXT_PUBLIC_GITHUB_URL",
      email: "NEXT_PUBLIC_CONTACT_EMAIL",
      resume: "NEXT_PUBLIC_RESUME_URL",
    });
  });
});

describe("contactPermissions", () => {
  it("approves the professional channels for public use", () => {
    expect(contactPermissions.whatsapp).toEqual({
      approved: true,
      public: true,
    });
    expect(contactPermissions.linkedin).toEqual({
      approved: true,
      public: true,
    });
    expect(contactPermissions.github).toEqual({
      approved: true,
      public: true,
    });
    expect(contactPermissions.email).toEqual({
      approved: true,
      public: true,
    });
    expect(contactPermissions.resume).toEqual({
      approved: true,
      public: true,
    });
  });
});

describe("résumé links", () => {
  it("opens the corresponding Reactive Resume page for each locale", () => {
    const base = "https://resume.ramondias.dev.br/ramondiasmonteiro";
    expect(getContactHref("resume", "pt", "public")).toBe(
      `${base}/ramon-dias-desenvolvedor-mobile-pt`,
    );
    expect(getContactHref("resume", "en", "public")).toBe(
      `${base}/ramon-dias-mobile-developer-en`,
    );
  });
});

describe("buildWhatsAppUrl", () => {
  it("returns null for missing or invalid E.164 digits", () => {
    expect(buildWhatsAppUrl(null, "pt")).toBeNull();
    expect(buildWhatsAppUrl("", "pt")).toBeNull();
    expect(buildWhatsAppUrl("0123456789", "pt")).toBeNull();
    expect(buildWhatsAppUrl("+15550001111", "en")).toBeNull();
    expect(buildWhatsAppUrl("123", "pt")).toBeNull();
  });

  it("builds wa.me URL with locale message for synthetic digits", () => {
    const digits = "15550001111";
    const pt = buildWhatsAppUrl(digits, "pt");
    const en = buildWhatsAppUrl(digits, "en");

    expect(pt).toBe(
      `https://wa.me/${digits}?text=${encodeURIComponent(whatsAppMessages.pt)}`,
    );
    expect(en).toBe(
      `https://wa.me/${digits}?text=${encodeURIComponent(whatsAppMessages.en)}`,
    );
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

describe("contactHref", () => {
  const allowed = { approved: true, public: true };
  const blocked = { approved: false, public: false };

  it("returns null when channel is not approved or not public in public mode", () => {
    expect(
      contactHref("linkedin", "pt", "https://example.com/in/x", blocked, "review"),
    ).toBeNull();
    expect(
      contactHref(
        "linkedin",
        "pt",
        "https://example.com/in/x",
        { approved: true, public: false },
        "public",
      ),
    ).toBeNull();
  });

  it("builds mailto only for syntactically valid emails", () => {
    expect(
      contactHref("email", "en", "person@example.com", allowed, "review"),
    ).toBe("mailto:person@example.com");
    expect(
      contactHref("email", "en", "not-an-email", allowed, "review"),
    ).toBeNull();
  });

  it("delegates https channels to approvedHttps", () => {
    expect(
      contactHref(
        "github",
        "pt",
        "https://example.com/org/repo",
        allowed,
        "review",
      ),
    ).toBe("https://example.com/org/repo");
    expect(
      contactHref("resume", "pt", "http://example.com/cv.pdf", allowed, "review"),
    ).toBeNull();
  });

  it("builds WhatsApp href from synthetic E.164 digits when approved", () => {
    const href = contactHref("whatsapp", "pt", "15550001111", allowed, "public");
    expect(href).toContain("https://wa.me/15550001111?text=");
  });
});
