export const LOCALE_STORAGE_KEY = "ramon-locale" as const;

export const LOCALES = ["pt", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Blocking lang init (DEC-V2-010): path locale — first segment `en` → `en`,
 * otherwise `pt-BR` (covers `/`, `/pt`, and non-locale paths).
 */
export function getHtmlLangInitScript(): string {
  return `try{var l=location.pathname.split('/')[1];document.documentElement.lang=l==='en'?'en':'pt-BR'}catch(e){}`;
}
