import { LocaleRootRedirect } from "@/components/shared/locale-root-redirect";
import { copy } from "@/content/portfolio";

/**
 * LOV-UI-001 — `/` renders PT portfolio (stub) and may client-redirect to `/en`
 * when `localStorage["ramon-locale"] === "en"` (Lovable `src/routes/index.tsx`).
 */
export default function RootPortfolioPage() {
  const t = copy.pt;

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-background px-gutter py-section text-foreground">
      <LocaleRootRedirect />
      <p className="font-mono text-sm text-muted-foreground">
        i18n · TASK-014 · / · pt
      </p>
      <h1 className="font-display text-4xl font-medium tracking-tight">
        {t.hello}
      </h1>
      <p className="max-w-prose text-center text-muted-foreground">
        {t.intro}
      </p>
    </main>
  );
}
