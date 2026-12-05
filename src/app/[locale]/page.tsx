import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Heading } from "@/components/shared/heading";
import { isLocale, LOCALES } from "@/config/locale";
import { copy, getLocale } from "@/content/portfolio";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * LOV-UI-002 / LOV-UI-003 — `/pt` and `/en` portfolio stubs.
 * TASK-012 smoke: Container / Section / Heading consume responsive tokens.
 */
export default async function LocalePortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) {
    notFound();
  }

  const locale = getLocale(raw);
  const t = copy[locale];
  const p = t.projects;

  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <Section>
        <Container>
          <Heading
            number="01"
            label={p.label}
            title={p.title}
            description={p.description}
          />
          <p className="section-description mt-4 font-mono text-sm">
            i18n · TASK-012 · /{locale}
          </p>
        </Container>
      </Section>
    </main>
  );
}
