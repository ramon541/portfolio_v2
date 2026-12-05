import { notFound } from "next/navigation";

import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { isLocale, LOCALES } from "@/config/locale";
import { getLocale } from "@/content/portfolio";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * LOV-UI-002 / LOV-UI-003 — `/pt` and `/en` portfolio stubs.
 * TASK-015: Header + section id stubs for nav observer.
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

  return <PortfolioShell locale={locale} />;
}
