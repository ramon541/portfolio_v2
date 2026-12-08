import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { SiteShell } from "@/components/layout/site-shell";
import { isLocale, LOCALES, type Locale } from "@/config/locale";
import {
  isProjectId,
  projectIds,
  type ProjectId,
} from "@/features/portfolio/content";
import { CaseStudy } from "@/features/projects/components/case-study";
import { createPortfolioMetadata } from "@/lib/portfolio-metadata";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    projectIds.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale) || !isProjectId(slug)) {
    return {};
  }
  return createPortfolioMetadata(slug, rawLocale);
}

/**
 * Case route — `params` stay behind Suspense so Partial Prefetching can share
 * an App Shell across `/[locale]/projects/[slug]` links (instant-shell-url-data).
 */
export default function CasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<CaseRouteFallback />}>
      <CasePageContent params={params} />
    </Suspense>
  );
}

async function CasePageContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale) || !isProjectId(slug)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const projectId: ProjectId = slug;

  return (
    <SiteShell locale={locale} pathname={`/${locale}/projects/${projectId}`}>
      <CaseStudy locale={locale} project={projectId} />
    </SiteShell>
  );
}

function CaseRouteFallback() {
  return (
    <main
      id="main-content"
      className="case-page portfolio-container mx-auto w-full max-w-container px-layout-gutter outline-none"
      aria-busy="true"
      data-page="case-pending"
    >
      <div className="case-breadcrumb">
        <div className="h-4 w-36 rounded-sm bg-muted" />
        <div className="h-3 w-44 rounded-sm bg-muted" />
      </div>
      <div className="case-hero">
        <div className="h-10 w-48 max-w-full rounded-sm bg-muted" />
        <div className="mt-6 h-7 w-full max-w-xl rounded-sm bg-muted" />
        <div className="mt-4 h-20 w-full max-w-2xl rounded-sm bg-muted/70" />
      </div>
    </main>
  );
}
