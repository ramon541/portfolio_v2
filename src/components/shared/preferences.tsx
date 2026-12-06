"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/components/providers/theme-provider";
import { Button } from "@/components/ui/button";
import { isLocale, LOCALE_STORAGE_KEY } from "@/config/locale";
import { copy, type Locale } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export interface PreferencesProps {
  locale: Locale;
  className?: string;
}

/**
 * Swap the first path segment when it is a locale; otherwise go to `/{locale}`.
 * Preserves the rest of the path (e.g. `/pt/projects/mobile` → `/en/projects/mobile`).
 */
export function localeHref(pathname: string, nextLocale: Locale): string {
  const segments = pathname.split("/");
  if (segments.length >= 2 && isLocale(segments[1])) {
    segments[1] = nextLocale;
    const next = segments.join("/");
    return next === "" ? `/${nextLocale}` : next;
  }
  return `/${nextLocale}`;
}

/**
 * PT/EN switcher + sun/moon theme toggle — Lovable `preferences.tsx` @ 91ca9ee…
 * LOV-UI-024 / LOV-UX-004–005. Persists `ramon-locale`; theme via ThemeProvider (`ramon-theme`).
 *
 * Icons use CSS `.dark` visibility (no mount gate) to avoid hydration mismatch
 * while matching Lovable Moon (light) / Sun (dark).
 */
export function Preferences({ locale, className }: PreferencesProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // localStorage may be unavailable (private mode / SSR edge cases).
    }
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  function toggleTheme() {
    const currentlyDark =
      resolvedTheme === "dark" ||
      (resolvedTheme == null &&
        document.documentElement.classList.contains("dark"));
    setTheme(currentlyDark ? "light" : "dark");
  }

  return (
    <div className={cn("preferences", className)} data-slot="preferences">
      <div
        className="language-switch"
        role="group"
        aria-label={locale === "pt" ? "Idioma" : "Language"}
      >
        <Link
          href={localeHref(pathname, "pt")}
          aria-current={locale === "pt" ? "page" : undefined}
        >
          PT
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={localeHref(pathname, "en")}
          aria-current={locale === "en" ? "page" : undefined}
        >
          EN
        </Link>
      </div>
      <span className="control-divider" aria-hidden="true" />
      <Button
        variant="ghost"
        size="icon"
        type="button"
        onClick={toggleTheme}
        aria-label={copy[locale].theme}
        title={copy[locale].theme}
      >
        <Sun className="hidden dark:block" aria-hidden="true" />
        <Moon className="block dark:hidden" aria-hidden="true" />
      </Button>
    </div>
  );
}
