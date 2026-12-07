import Link from "next/link";

import { homePath } from "@/config/locale";
import type { Locale } from "@/config/locale";
import {
  caseContent,
  getContent,
  projectRecords,
  type ProjectId,
} from "@/features/portfolio/content";

/**
 * Temporary case route body for TASK-015 (stable routes + localized copy).
 * Full case UI = TASK-026.
 */
export function CaseRouteScaffold({
  locale,
  projectId,
}: {
  locale: Locale;
  projectId: ProjectId;
}) {
  const t = getContent(locale);
  const record = projectRecords[projectId];
  const study = caseContent[locale][projectId];

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-full w-full max-w-container flex-1 flex-col gap-8 px-layout-gutter py-section"
      data-route={`case-${projectId}`}
    >
      <p className="font-mono text-xs text-accent-text">{study.category}</p>
      <div className="max-w-3xl space-y-4">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {record.name}
        </h1>
        <h2 className="font-display text-xl font-medium text-foreground sm:text-2xl">
          {study.title}
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          {study.description}
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          {record.stack.join(" · ")}
        </p>
      </div>
      <Link
        href={homePath(locale)}
        className="w-fit text-sm text-accent-text underline-offset-4 hover:underline"
      >
        {t.errors.home}
      </Link>
    </main>
  );
}
