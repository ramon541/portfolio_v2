import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { isLocale, LOCALES } from "@/config/locale";
import { getLocale } from "@/content/portfolio";
import { createPortfolioMetadata } from "@/lib/portfolio-metadata";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * LOV-UI-002 / LOV-UI-003 — `/pt` and `/en` portfolio.
 * SEO: `portfolioHead(locale)` via Metadata API (Lovable `pt.tsx` / `en.tsx`).
 * Instant Navigations: await `params` only inside Suspense (URL data).
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  "use cache";

  const { locale: raw } = await params;
  if (!isLocale(raw)) {
    return {};
  }

  return createPortfolioMetadata(getLocale(raw));
}

export default function LocalePortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <LocalePortfolioContent params={params} />
    </Suspense>
  );
}

async function LocalePortfolioContent({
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
