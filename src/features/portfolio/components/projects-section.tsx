import Link from "next/link";
import { ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";

import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectMedia } from "@/components/shared/graphics";
import { Button } from "@/components/ui/button";
import { projectPath, type Locale } from "@/config/locale";
import {
  getContent,
  projectIds,
  projectRecords,
  type ProjectId,
} from "@/features/portfolio/content";
import { isReview } from "@/features/portfolio/presentation";
import {
  mediaCaption,
  projectState,
} from "@/features/portfolio/project-state";

/**
 * Projects — Lovable `PortfolioHome` projects block @ ba27f721…
 * Project cards link to their localized cases via DEC-V2-010 paths.
 */
export function ProjectsSection({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <section
      id="projects"
      className="projects-section portfolio-container mx-auto w-full max-w-container px-layout-gutter"
      aria-labelledby="projects-title"
      data-section="projects"
    >
      <div data-reveal>
        <SectionHeading
          label={t.projects.label}
          title={t.projects.title}
          titleId="projects-title"
          description={t.projects.description}
        />
      </div>
      <div className="project-list">
        {projectIds.map((project) => (
          <ProjectEntry
            key={project}
            project={project}
            locale={locale}
          />
        ))}
      </div>
      {isReview() ? (
        <p className="private-note">
          <LockKeyhole aria-hidden="true" />
          {t.projects.privateNote}
        </p>
      ) : null}
    </section>
  );
}

function ProjectEntry({
  project,
  locale,
}: {
  project: ProjectId;
  locale: Locale;
}) {
  const t = getContent(locale);
  const card = t.projects.cards[project];
  const data = projectRecords[project];
  const state = projectState(data, locale);
  const destination = projectPath(locale, project);
  const showStatusInCopy = Boolean(state.production || state.storeLinks.length || !state.hasCover);

  return (
    <article className={`project-entry project-entry--${project}`}>
      <div className="project-copy">
        <div className="project-category technical">
          <span>{card.category}</span>
        </div>
        {showStatusInCopy ? (
          <p className="production-status technical">
            <span className="production-status__dot" aria-hidden="true" />
            {state.status}
          </p>
        ) : null}
        <h3>
          <Link href={destination}>
            {data.name}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </h3>
        <p className="project-subtitle">{card.title}</p>
        <p className="project-description">{card.summary}</p>
        <p className="project-focus technical">{card.focus}</p>
        <ul className="technology-inline" aria-label={t.cases.stack}>
          {data.stack.slice(0, 3).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <Button variant="editorialLink" asChild>
          <Link href={destination}>
            {t.projects.view}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      {state.hasCover ? (
        <figure className="project-figure">
          <Link
            className="project-art-link"
            href={destination}
            aria-label={`${data.name} — ${t.projects.view}`}
          >
            <ProjectMedia project={project} locale={locale} />
          </Link>
          {state.production ? null : (
            <figcaption className="technical">
              {mediaCaption(data.media, locale)}
            </figcaption>
          )}
          {showStatusInCopy ? null : (
            <p className="project-status technical">
              <span className="status-outline" aria-hidden="true" />
              {state.status}
            </p>
          )}
        </figure>
      ) : null}
    </article>
  );
}
