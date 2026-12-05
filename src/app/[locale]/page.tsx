import { notFound } from "next/navigation";
import { copy, getLocale } from "@/content/portfolio";
import { isLocale, LOCALES } from "@/config/locale";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * LOV-UI-002 / LOV-UI-003 — `/pt` and `/en` portfolio stubs.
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

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-background px-gutter py-section text-foreground">
      <p className="font-mono text-sm text-muted-foreground">
        i18n · TASK-014 · /{locale}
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
