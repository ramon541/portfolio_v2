"use client";

import { Moon, Sun } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/providers/theme-provider";
import {
  LOCALE_STORAGE_KEY,
  switchLocalePath,
  type Locale,
} from "@/config/locale";
import { content } from "@/features/portfolio/content";
import { portfolioSections } from "@/features/portfolio/navigation";

export interface PreferencesProps {
  locale: Locale;
}

/**
 * Language + theme controls — Lovable header tools @ ba27f721…
 * LOV-UX-005 / LOV-UX-006: toggle light/dark (no System UI); path locale + hash/scroll.
 */
export function Preferences({ locale }: PreferencesProps) {
  const t = content[locale];
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Defer so setState is not sync in the effect body (eslint react-hooks).
    queueMicrotask(() => setMounted(true));
  }, []);

  const themeLabel = mounted
    ? `${resolvedTheme === "dark" ? t.dark : t.light} · ${t.themeAction} ${resolvedTheme === "dark" ? t.light : t.dark}`
    : t.theme;

  const ThemeIcon = mounted && resolvedTheme === "dark" ? Moon : Sun;

  const toggleTheme = useCallback(() => {
    const applyTheme = () => {
      const current = document.documentElement.dataset.theme;
      setTheme(current === "dark" ? "light" : "dark");
    };

    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      applyTheme();
      return;
    }

    document.startViewTransition(() => flushSync(applyTheme));
  }, [setTheme]);

  const changeLanguage = useCallback(() => {
    const nextLocale: Locale = locale === "en" ? "pt" : "en";
    const readingLine =
      (document.querySelector(".site-header")?.getBoundingClientRect().bottom ??
        88) + 32;
    const anchor = ["main-content", ...portfolioSections]
      .map((id) => document.getElementById(id))
      .filter(
        (element): element is HTMLElement =>
          !!element && element.getBoundingClientRect().top <= readingLine,
      )
      .at(-1);
    const offset = anchor?.getBoundingClientRect().top;
    const anchorId = anchor?.id;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const nextPath = `${switchLocalePath(pathname, nextLocale)}${hash}`;

    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      /* Preference still works via path. */
    }

    document.documentElement.lang = nextLocale === "en" ? "en" : "pt-BR";
    router.replace(nextPath, { scroll: false });

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const currentAnchor = anchorId
          ? document.getElementById(anchorId)
          : null;
        if (!currentAnchor || offset === undefined) return;
        window.scrollBy({
          top: currentAnchor.getBoundingClientRect().top - offset,
          behavior: "instant",
        });
      }),
    );
  }, [locale, pathname, router]);

  return (
    <>
      <Button
        variant="editorialGhost"
        size="icon"
        type="button"
        onClick={changeLanguage}
        title={t.language}
        aria-label={t.language}
      >
        <span className="language-code">{locale === "en" ? "EN" : "PT"}</span>
      </Button>
      <span className="tool-divider" aria-hidden />
      <Button
        variant="editorialGhost"
        size="icon"
        type="button"
        onClick={toggleTheme}
        title={themeLabel}
        aria-label={themeLabel}
        aria-pressed={mounted ? resolvedTheme === "dark" : undefined}
      >
        <ThemeIcon aria-hidden />
      </Button>
    </>
  );
}
