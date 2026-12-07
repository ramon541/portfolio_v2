"use client";

import {
  ThemeProvider as NextThemesProvider,
  useTheme,
  type ThemeProviderProps,
} from "next-themes";

import {
  THEME_STORAGE_KEY,
  nextTheme,
  readThemePreference,
  resolveTheme,
} from "@/components/providers/theme-config";

export {
  useTheme,
  THEME_STORAGE_KEY,
  nextTheme,
  readThemePreference,
  resolveTheme,
};

/**
 * Client boundary for light/dark theming (LOV-UX-005).
 * Root layout stays a Server Component; wrap `children` only.
 *
 * - Class + `data-theme` (Lovable Preferences applies both after resolve)
 * - Storage: `ramon-theme` (`light` | `dark`; unset → system via `enableSystem`)
 * - Themes list is only light/dark — no persistent “System” UI option (TASK-017)
 * - `setTheme` for Preferences UI (TASK-017)
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute={["class", "data-theme"]}
      defaultTheme="system"
      enableSystem
      enableColorScheme
      storageKey={THEME_STORAGE_KEY}
      themes={["light", "dark"]}
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
