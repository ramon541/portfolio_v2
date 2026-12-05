import type { Locale } from "@/content/portfolio";
import { demoProjects } from "@/content/projects";

/** Lovable SSOT: `localStorage` key in `preferences.tsx` / `index.tsx` @ `91ca9ee…`. */
export const LOCALE_STORAGE_KEY = "ramon-locale" as const;

export const LOCALES = ["pt", "en"] as const satisfies readonly Locale[];

export const DEFAULT_LOCALE: Locale = "pt";

export const PROJECT_SLUGS = demoProjects.map((project) => project.slug);

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isProjectSlug(value: string): boolean {
  return PROJECT_SLUGS.includes(value);
}

/**
 * Blocking lang init aligned to Lovable `__root.tsx`:
 * first path segment `en` → `en`, otherwise `pt-BR`.
 */
export function getHtmlLangInitScript(): string {
  return `try{var l=location.pathname.split('/')[1];document.documentElement.lang=l==='en'?'en':'pt-BR'}catch(e){}`;
}
