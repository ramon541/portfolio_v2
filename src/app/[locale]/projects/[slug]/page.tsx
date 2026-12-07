import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout/site-shell";
import { isLocale, LOCALES, type Locale } from "@/config/locale";
import {
  isProjectId,
  projectIds,
  type ProjectId,
} from "@/features/portfolio/content";
import { CaseStudy } from "@/features/projects/components/case-study";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    projectIds.map((slug) => ({ locale, slug })),
  );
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
