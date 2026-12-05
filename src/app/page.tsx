import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Heading } from "@/components/shared/heading";
import { LocaleRootRedirect } from "@/components/shared/locale-root-redirect";
import { copy } from "@/content/portfolio";

/**
 * LOV-UI-001 — `/` renders PT portfolio (stub) and may client-redirect to `/en`
 * when `localStorage["ramon-locale"] === "en"` (Lovable `src/routes/index.tsx`).
 * TASK-012 smoke: Container / Section / Heading consume responsive tokens.
 */
export default function RootPortfolioPage() {
  const t = copy.pt;
  const p = t.projects;

  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <LocaleRootRedirect />
      <Section>
        <Container>
          <Heading
            number="01"
            label={p.label}
            title={p.title}
            description={p.description}
          />
          <p className="section-description mt-4 font-mono text-sm">
            i18n · TASK-012 · / · pt
          </p>
        </Container>
      </Section>
    </main>
  );
}
