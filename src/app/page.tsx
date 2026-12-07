import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { PortfolioHome } from "@/features/portfolio/components/hero-section";
import { createPortfolioMetadata } from "@/lib/portfolio-metadata";

/** Default PT home (`/`) — chrome via SiteShell (Lovable `__root` parity). */
export const metadata: Metadata = createPortfolioMetadata("home", "pt");

export default function RootPage() {
  return (
    <SiteShell locale="pt" pathname="/">
      <PortfolioHome locale="pt" />
    </SiteShell>
  );
}
