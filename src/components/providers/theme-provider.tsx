"use client";

import {
  ThemeProvider as NextThemesProvider,
  useTheme,
  type ThemeProviderProps,
} from "next-themes";

import { THEME_STORAGE_KEY } from "@/components/providers/theme-config";

export { useTheme, THEME_STORAGE_KEY };

/**
 * Client boundary for light/dark theming (Lovable LOV-UX-004 / TECH-005).
 * Root layout stays a Server Component; wrap `children` only.
 *
 * - Class strategy: `attribute="class"` → `.dark` (light = no `.dark`)
 * - Storage: `ramon-theme` (`light` | `dark`; unset → system via `enableSystem`)
 * - `setTheme` available for Preferences UI (TASK-016)
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      enableColorScheme
      storageKey={THEME_STORAGE_KEY}
      themes={["light", "dark"]}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
