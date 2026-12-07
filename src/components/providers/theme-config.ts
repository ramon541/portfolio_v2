/** Lovable v2 / Preferences: `localStorage` theme key. */
export const THEME_STORAGE_KEY = "ramon-theme" as const;

/**
 * Blocking anti-FOUC init (Lovable v2 parity):
 * - `t === "dark"` → `.dark`
 * - missing / `"system"` → `prefers-color-scheme`
 */
export function getThemeInitScript(
  storageKey: string = THEME_STORAGE_KEY,
): string {
  return `try{var t=localStorage.getItem('${storageKey}');document.documentElement.classList.toggle('dark',t==='dark'||((!t||t==='system')&&matchMedia('(prefers-color-scheme: dark)').matches))}catch(e){}`;
}
