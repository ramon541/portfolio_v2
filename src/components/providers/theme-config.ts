/** Lovable v2 / Preferences: `localStorage` theme key. */
export const THEME_STORAGE_KEY = "ramon-theme" as const;

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

/** Parity Lovable `readThemePreference` — only `light`/`dark` persist; else system. */
export function readThemePreference(value: string | null): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

/** Parity Lovable `resolveTheme`. */
export function resolveTheme(
  preference: ThemePreference,
  systemDark: boolean,
): ResolvedTheme {
  return preference === "system" ? (systemDark ? "dark" : "light") : preference;
}

/**
 * Parity Lovable `nextTheme` — toggle always yields explicit `light`|`dark`
 * (system is only the unset / initial preference, never a persistent UI option).
 */
export function nextTheme(
  preference: ThemePreference,
  systemDark: boolean,
): ResolvedTheme {
  return resolveTheme(preference, systemDark) === "dark" ? "light" : "dark";
}

/**
 * Blocking anti-FOUC init — parity Lovable `__root.tsx` ScriptOnce @ ba27f721…:
 * `dark` if stored `dark`, else if not explicitly `light` follow prefers-color-scheme.
 * Also sets `data-theme` so `[data-theme=dark]` tokens match before hydration.
 */
export function getThemeInitScript(
  storageKey: string = THEME_STORAGE_KEY,
): string {
  return `try{var p=localStorage.getItem('${storageKey}');var dark=p==='dark'||(p!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',dark);document.documentElement.setAttribute('data-theme',dark?'dark':'light')}catch(e){}`;
}
