/**
 * Site document defaults + canonical origin.
 * Production domain only via `NEXT_PUBLIC_SITE_URL` — never invent or use Lovable preview.
 */

export const siteConfig = {
  title: "Ramon Dias — Software Engineer · ramon.",
  description:
    "Ramon Dias: Software Engineer especializado em mobile, com visão de ponta a ponta. Projetos, experiência e abordagem de engenharia.",
  author: "Ramon Dias",
} as const;

/** Local smoke fallback when `NEXT_PUBLIC_SITE_URL` is unset or rejected. */
export const LOCAL_SITE_URL = "http://localhost:3000" as const;

function isForbiddenHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "lovable.app" ||
    host === "lovable.dev" ||
    host.endsWith(".lovable.app") ||
    host.endsWith(".lovable.dev") ||
    host.includes("id-preview")
  );
}

/**
 * Validates an absolute site origin for canonical / sitemap / robots.
 * Rejects Lovable preview hosts and non-http(s) schemes.
 * Allows `http:` only for localhost / 127.0.0.1.
 */
export function parseSiteUrl(raw: string | undefined | null): string | null {
  if (!raw || raw.trim() !== raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.username || url.password) return null;
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;

    const host = url.hostname.toLowerCase();
    if (isForbiddenHostname(host)) return null;

    const isLocal =
      host === "localhost" || host === "127.0.0.1" || host === "[::1]";
    if (url.protocol === "http:" && !isLocal) return null;

    url.hash = "";
    url.search = "";
    const path = url.pathname.replace(/\/+$/, "");
    // Allow base-path deployments; normalize without trailing slash.
    return path ? `${url.origin}${path}` : url.origin;
  } catch {
    return null;
  }
}

/** True when env provides a validated production/local origin (not fallback). */
export function isSiteUrlConfigured(): boolean {
  return parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) !== null;
}

/**
 * Canonical site origin for Metadata `metadataBase`, sitemap and robots.
 * Unset / invalid / preview → `LOCAL_SITE_URL` (documented gap — not a live domain).
 */
export function getSiteUrl(): string {
  return parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ?? LOCAL_SITE_URL;
}

export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  if (!pathname || pathname === "/") {
    return `${base}/`;
  }
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${path}`;
}
