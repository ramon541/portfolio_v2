import type { Metadata } from "next";
import { notFound } from "next/navigation";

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

export default async function CasePage({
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
