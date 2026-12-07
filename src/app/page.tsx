import { SiteShell } from "@/components/layout/site-shell";
import { ScaffoldPlaceholder } from "@/components/shared/scaffold-placeholder";

/** Default PT home (`/`) — chrome via SiteShell (Lovable `__root` parity). */
export default function RootPage() {
  return (
    <SiteShell locale="pt" pathname="/">
      <ScaffoldPlaceholder locale="pt" />
    </SiteShell>
  );
}
