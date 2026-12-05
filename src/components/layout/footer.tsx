import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";

import { Container } from "@/components/layout/container";
import { Brand } from "@/components/shared/brand";
import { Button } from "@/components/ui/button";
import { copy, type Locale } from "@/content/portfolio";

export interface FooterProps {
  locale: Locale;
}

/** Copyright year — Cache Components requires `use cache` for `Date` (Next 16). */
async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/**
 * Site footer — parity with Lovable `Footer` in `portfolio.tsx` @ 91ca9ee…
 * LOV-UI-022 / LOV-UX-012. Brand + copyright/rights + back-to-top `#main`.
 */
export async function Footer({ locale }: FooterProps) {
  const t = copy[locale];
  const year = await getCopyrightYear();

  return (
    <Container as="footer" className="footer">
      <div>
        <Brand />
        {/* Hardcoded EN in Lovable SSOT — not locale content */}
        <p>Mobile Developer / Software Engineering</p>
      </div>
      <span>
        © {year} Ramon Dias
        <br />
        {t.rights}
      </span>
      <Button variant="outline" size="icon" asChild>
        <a href="#main" aria-label={t.top} title={t.top}>
          <ArrowUp />
        </a>
      </Button>
    </Container>
  );
}
