"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Brand } from "@/components/shared/brand";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locale";
import { content } from "@/features/portfolio/content";
import { homeBase, navigateHome } from "@/features/portfolio/navigation";
import { isReview } from "@/features/portfolio/presentation";

export interface FooterProps {
  locale: Locale;
  /** When on `/pt…`, keep explicit PT home (DEC-V2-010). Falls back to `usePathname`. */
  pathname?: string;
}

/**
 * Site footer — Lovable `PortfolioFooter` @ ba27f721…
 * Brand `symbolOnly` (RD); signature; meta; back-to-top → same-page `#top`
 * (not home — logo already returns to the portfolio).
 * Client leaf so SiteShell layouts can omit pathname (parity Header).
 */
export function Footer({ locale, pathname: pathnameHint }: FooterProps) {
  const pathname = usePathname();
  const t = content[locale];
  const base = homeBase(locale, pathnameHint ?? pathname);

  return (
    <footer className="site-footer portfolio-container mx-auto w-full max-w-container px-layout-gutter">
      <div className="footer-brand">
        <Link
          href={base}
          aria-label={t.homeLabel}
          onNavigate={(event) => navigateHome(event, base)}
        >
          <Brand symbolOnly />
        </Link>
        <span>{t.hero.signature}</span>
      </div>
      <div className="footer-meta">
        <span>{t.footer}</span>
        {isReview() ? (
          <span className="technical">{t.prototype}</span>
        ) : null}
      </div>
      <Button variant="editorialGhost" size="icon" asChild>
        <a href="#top" title={t.contact.backTop} aria-label={t.contact.backTop}>
          <ArrowUp aria-hidden />
        </a>
      </Button>
    </footer>
  );
}
