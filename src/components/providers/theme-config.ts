/** Lovable SSOT: `localStorage` key in `__root.tsx` / `preferences.tsx` @ `91ca9ee…`. */
export const THEME_STORAGE_KEY = "ramon-theme" as const;

/**
 * Blocking anti-FOUC init aligned to Lovable `__root.tsx`:
 * - `t === "dark"` → `.dark`
 * - missing key → `prefers-color-scheme`
 * - also treats `"system"` (next-themes default) like missing, for script/provider parity
 */
export function getThemeInitScript(
  storageKey: string = THEME_STORAGE_KEY,
): string {
  return `try{var t=localStorage.getItem('${storageKey}');document.documentElement.classList.toggle('dark',t==='dark'||((!t||t==='system')&&matchMedia('(prefers-color-scheme: dark)').matches))}catch(e){}`;
}
