import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { isLocale, isProjectSlug, LOCALES, PROJECT_SLUGS } from "@/config/locale";
import { getLocale } from "@/content/portfolio";
import { getProject } from "@/content/projects";
import { CaseStudy } from "@/features/projects/components/case-study";
import { createPortfolioMetadata } from "@/lib/portfolio-metadata";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECT_SLUGS.map((slug) => ({ locale, slug })),
  );
}

/**
 * Case routes — LOV-UI-004 / LOV-UI-005 / LOV-UX-011.
 * SEO: `portfolioHead(locale, true)` + title/description overrides
 * (Lovable `$locale.projects.$slug.tsx` @ `91ca9ee…`).
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  "use cache";

  const { locale: rawLocale, slug } = await params;

  if (!isLocale(rawLocale) || !isProjectSlug(slug)) {
    return { robots: { index: false, follow: true } };
  }

  const locale = getLocale(rawLocale);
  const project = getProject(slug);

  if (!project) {
    return { robots: { index: false, follow: true } };
  }

  return createPortfolioMetadata(locale, {
    casePage: true,
    title: `${project.name} — Ramon Dias`,
    description: project[locale].description,
  });
}

/**
 * Instant Navigations: await `params` only inside Suspense (URL data).
 * Invalid locale/slug → 404 (Lovable `beforeLoad` @ `91ca9ee…`).
 */
export default function ProjectCasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ProjectCaseContent params={params} />
    </Suspense>
  );
}

async function ProjectCaseContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;

  if (!isLocale(rawLocale) || !isProjectSlug(slug)) {
    notFound();
  }

  const locale = getLocale(rawLocale);
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return <CaseStudy locale={locale} slug={slug} />;
}
