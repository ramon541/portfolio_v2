import {
  EvolutionLines,
  ProjectMedia,
} from "@/components/shared/graphics";
import type { Locale } from "@/config/locale";
import { projectIds, projectRecords } from "@/features/portfolio/content";
import { mediaCaption } from "@/features/portfolio/project-state";

/**
 * Temporary scaffold smoke for TASK-014 (Evolution Lines mobile + ProjectMedia captions).
 */
export function GraphicsSmoke({ locale }: { locale: Locale }) {
  return (
    <div
      className="flex w-full flex-col gap-8 border-t border-border pt-8"
      data-smoke="task-014"
    >
      <p className="font-mono text-xs text-muted-foreground">
        Graphics smoke — Evolution Lines + conceptual ProjectMedia
      </p>
      <div className="hero-art border border-border" data-smoke-hero-art>
        <EvolutionLines />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projectIds.map((id) => (
          <figure key={id} className="space-y-2">
            <ProjectMedia project={id} locale={locale} />
            <figcaption className="technical text-muted-foreground">
              {mediaCaption(projectRecords[id].media, locale)}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
