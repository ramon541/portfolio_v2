import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { SiteShell } from "@/components/layout/site-shell";
import { isLocale, LOCALES, type Locale } from "@/config/locale";
import { PortfolioHome } from "@/features/portfolio/components/hero-section";
import { createPortfolioMetadata } from "@/lib/portfolio-metadata";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) {
    return {};
  }
  return createPortfolioMetadata("home", raw);
}

/**
 * Locale home — `params` behind Suspense for Partial Prefetching App Shell
 * (instant-shell-url-data).
 */
export default function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<LocaleRouteFallback />}>
      <LocalePageContent params={params} />
    </Suspense>
  );
}

async function LocalePageContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) {
    notFound();
  }

  const locale: Locale = raw;
  return (
    <SiteShell locale={locale} pathname={`/${locale}`}>
      <PortfolioHome locale={locale} />
    </SiteShell>
  );
}

function LocaleRouteFallback() {
  return (
    <main
      id="main-content"
      className="outline-none"
      aria-busy="true"
      data-page="home-pending"
    >
      <section className="hero-section portfolio-container mx-auto w-full max-w-container px-layout-gutter">
        <div className="hero-layout">
          <div className="hero-copy space-y-4">
            <div className="h-3 w-52 rounded-sm bg-muted" />
            <div className="h-12 w-72 max-w-full rounded-sm bg-muted" />
            <div className="h-6 w-48 rounded-sm bg-muted" />
            <div className="h-20 w-full max-w-md rounded-sm bg-muted/70" />
            <div className="flex gap-3 pt-2">
              <div className="h-12 w-44 rounded-md bg-muted" />
              <div className="h-12 w-40 rounded-md bg-muted/70" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
