import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { RevealObserver } from "@/components/shared/reveal-observer";
import type { Locale } from "@/config/locale";

export interface SiteShellProps {
  locale: Locale;
  /**
   * Optional path hint for Footer home/back-to-top (DEC-V2-010 `/pt`).
   * When omitted, Footer resolves via `usePathname`.
   */
  pathname?: string;
  children: ReactNode;
}

/**
 * App chrome shell — Lovable `__root` RootComponent @ ba27f721…
 * Header + page outlet (`main`) + Footer. Document shell (html/lang/fonts/
 * anti-FOUC/ThemeProvider) stays in `app/layout.tsx`.
 *
 * RSC wrapper: only Header/Footer leaves are client.
 * Not used on not-found/error (parity Lovable — fallback pages are bare `main`).
 */
export function SiteShell({ locale, pathname, children }: SiteShellProps) {
  return (
    <>
      <RevealObserver />
      <Header locale={locale} />
      {children}
      <Footer locale={locale} pathname={pathname} />
    </>
  );
}
