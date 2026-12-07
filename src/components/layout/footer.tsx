import { ArrowUp } from "lucide-react";
import Link from "next/link";

import { Brand } from "@/components/shared/brand";
import { Button } from "@/components/ui/button";
import { homePath, type Locale } from "@/config/locale";
import { content } from "@/features/portfolio/content";
import { isReview } from "@/features/portfolio/presentation";

function homeBase(locale: Locale, pathnameHint?: string): string {
  if (
    pathnameHint === "/pt" ||
    (pathnameHint?.startsWith("/pt/") ?? false)
  ) {
    return "/pt";
  }
  return homePath(locale);
}

export interface FooterProps {
  locale: Locale;
  /** When on `/pt…`, keep explicit PT home (DEC-V2-010). */
  pathname?: string;
}

/**
 * Site footer — Lovable `PortfolioFooter` @ ba27f721…
 * Brand `symbolOnly` (RD); signature; meta; back-to-top → `#top`.
 */
export function Footer({ locale, pathname }: FooterProps) {
  const t = content[locale];
  const base = homeBase(locale, pathname);

  return (
    <footer
      data-smoke="footer"
      className="site-footer portfolio-container mx-auto w-full max-w-container px-layout-gutter"
    >
      <div className="footer-brand">
        <Link href={base} aria-label={t.homeLabel}>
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
        <Link
          href={`${base}#top`}
          title={t.contact.backTop}
          aria-label={t.contact.backTop}
        >
          <ArrowUp aria-hidden />
        </Link>
      </Button>
    </footer>
  );
}
