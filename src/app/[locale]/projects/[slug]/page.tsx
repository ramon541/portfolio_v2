import { notFound } from "next/navigation";
import { getLocale } from "@/content/portfolio";
import { demoLabel, getProject } from "@/content/projects";
import { isLocale, isProjectSlug, LOCALES, PROJECT_SLUGS } from "@/config/locale";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECT_SLUGS.map((slug) => ({ locale, slug })),
  );
}

/**
 * LOV-UI-004 / LOV-UI-005 — `/[locale]/projects/[slug]` case stubs.
 * Invalid locale or slug → 404 (Lovable `beforeLoad` @ `91ca9ee…`).
 */
export default async function ProjectCasePage({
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

  const content = project[locale];

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-background px-gutter py-section text-foreground">
      <p className="font-mono text-sm text-muted-foreground">
        i18n · TASK-014 · /{locale}/projects/{slug}
      </p>
      <p className="text-sm uppercase tracking-wide text-primary">
        {demoLabel(locale)}
      </p>
      <h1 className="font-display text-4xl font-medium tracking-tight">
        {project.name}
      </h1>
      <p className="max-w-prose text-center text-muted-foreground">
        {content.tagline}
      </p>
      <p className="max-w-prose text-center text-sm text-muted-foreground">
        {content.description}
      </p>
    </main>
  );
}
