import type { Metadata } from "next";

import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { LocaleRootRedirect } from "@/components/shared/locale-root-redirect";
import {
  ROOT_PORTFOLIO_TITLE,
  createPortfolioMetadata,
} from "@/lib/portfolio-metadata";

/**
 * LOV-UI-001 — `/` renders PT portfolio and may client-redirect to `/en`
 * when `localStorage["ramon-locale"] === "en"` (Lovable `src/routes/index.tsx`).
 * SEO: portfolioHead("pt") + title override @ `91ca9ee…`.
 */
export const metadata: Metadata = createPortfolioMetadata("pt", {
  title: ROOT_PORTFOLIO_TITLE,
});

export default function RootPortfolioPage() {
  return (
    <>
      <LocaleRootRedirect />
      <PortfolioShell locale="pt" />
    </>
  );
}
