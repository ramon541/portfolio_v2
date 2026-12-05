import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { isLocale, isProjectSlug, LOCALES, PROJECT_SLUGS } from "@/config/locale";
import { getLocale } from "@/content/portfolio";
import { getProject } from "@/content/projects";
import { CaseStudy } from "@/features/projects/components/case-study";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECT_SLUGS.map((slug) => ({ locale, slug })),
  );
}

/**
 * Case routes — LOV-UI-004 / LOV-UI-005 / LOV-UX-011.
 * Metadata: title/description from project + robots noindex,follow (Lovable
 * `portfolioHead(..., true)` + head override @ 91ca9ee…). Full bilingual SEO
 * parity remains TASK-029; cases need noindex now.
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

  const description = project[locale].description;
  const title = `${project.name} — Ramon Dias`;

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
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
