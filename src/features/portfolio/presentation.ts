/**
 * Presentation mode — Lovable `presentation.ts` @ ba27f721…
 * DEC-V2-011: default `review` (parity Lovable); flip to `public` only for produção autorizada.
 * Not access control. Never put confidential data in frontend records.
 */

export type PresentationMode = "review" | "public";

export const portfolioPresentation: { mode: PresentationMode } = {
  mode: "review",
};

export function isReview(
  mode: PresentationMode = portfolioPresentation.mode,
): boolean {
  return mode === "review";
}

export function indexingPolicy(
  mode: PresentationMode = portfolioPresentation.mode,
): string {
  return isReview(mode) ? "noindex, nofollow" : "index, follow";
}

export function approvedHttps(value: string | null): string | null {
  if (!value || value.trim() !== value) return null;
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      !url.hostname.includes(".")
    ) {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
}
