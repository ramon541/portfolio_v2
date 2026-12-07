export const LOCALE_STORAGE_KEY = "ramon-locale" as const;

/** Request header set by `src/proxy.ts` for SSR not-found locale. */
export const LOCALE_HEADER = "x-portfolio-locale" as const;

export const LOCALES = ["pt", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** First path segment → locale (`en` only when explicit; otherwise default PT). */
export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0] ?? "";
  return isLocale(segment) ? segment : DEFAULT_LOCALE;
}

/** Home path — `/` default PT; `/pt` explicit; `/en` English (DEC-V2-010). */
export function homePath(locale: Locale, explicitPt = false): string {
  if (locale === "en") return "/en";
  return explicitPt ? "/pt" : "/";
}

/** Case study path under locale prefix (`projects`, not Lovable `/projetos`). */
export function projectPath(locale: Locale, slug: string): string {
  return `/${locale}/projects/${slug}`;
}

/**
 * Swap path locale segment (DEC-V2-010). Preserves remaining segments.
 * `/` or non-prefixed → `/en…`; `/en…` → `/pt…` (explicit PT when leaving EN).
 */
export function switchLocalePath(pathname: string, nextLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  const hasLocalePrefix =
    segments.length > 0 && isLocale(segments[0] ?? "");
  const rest = hasLocalePrefix ? segments.slice(1) : segments;

  if (nextLocale === "en") {
    return rest.length ? `/en/${rest.join("/")}` : "/en";
  }

  // Prefer `/` for bare home; keep `/pt` when path had an explicit locale prefix.
  if (rest.length === 0) {
    return hasLocalePrefix ? "/pt" : "/";
  }
  return `/pt/${rest.join("/")}`;
}

/**
 * Blocking lang init (DEC-V2-010): path locale — first segment `en` → `en`,
 * otherwise `pt-BR` (covers `/`, `/pt`, and non-locale paths).
 */
export function getHtmlLangInitScript(): string {
  return `try{var l=location.pathname.split('/')[1];document.documentElement.lang=l==='en'?'en':'pt-BR'}catch(e){}`;
}
