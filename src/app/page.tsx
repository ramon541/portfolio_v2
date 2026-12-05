import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { LocaleRootRedirect } from "@/components/shared/locale-root-redirect";

/**
 * LOV-UI-001 — `/` renders PT portfolio (stub) and may client-redirect to `/en`
 * when `localStorage["ramon-locale"] === "en"` (Lovable `src/routes/index.tsx`).
 * TASK-015: Header + section id stubs for nav observer.
 */
export default function RootPortfolioPage() {
  return (
    <>
      <LocaleRootRedirect />
      <PortfolioShell locale="pt" />
    </>
  );
}
