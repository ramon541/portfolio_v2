import { SiteShell } from "@/components/layout/site-shell";
import { PortfolioHome } from "@/features/portfolio/components/hero-section";

/** Default PT home (`/`) — chrome via SiteShell (Lovable `__root` parity). */
export default function RootPage() {
  return (
    <SiteShell locale="pt" pathname="/">
      <PortfolioHome locale="pt" />
    </SiteShell>
  );
}
