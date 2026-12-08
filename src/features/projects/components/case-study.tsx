import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { EvidenceGallery, ProjectMedia } from "@/components/shared/graphics";
import { Button } from "@/components/ui/button";
import { homePath, projectPath, type Locale } from "@/config/locale";
import { availableContacts } from "@/features/portfolio/contacts";
import {
  getContent,
  projectRecords,
  type FeatureState,
  type ProjectId,
} from "@/features/portfolio/content";
import { isReview } from "@/features/portfolio/presentation";
import {
  mediaCaption,
  projectState,
  projectText,
} from "@/features/portfolio/project-state";

/**
 * Case study — Lovable `CaseStudy` @ ba27f721…
 * Typed sections; empty lists do not render; validation note only in review when needed.
 */
export function CaseStudy({
  locale,
  project,
}: {
  locale: Locale;
  project: ProjectId;
}) {
  const t = getContent(locale);
  const record = projectRecords[project];
  const state = projectState(record, locale);
  const text = projectText(
    project,
    locale,
    undefined,
    record.implementation === "confirmed",
  );
  const nextProject: ProjectId =
    project === "cinemap" ? "terra-valor" : "cinemap";
  const contact = availableContacts(locale)[0];
  const labels: Record<FeatureState, string> = {
    delivered: t.cases.delivered,
    "in-progress": t.cases.inProgress,
    planned: t.cases.planned,
  };

  const sections: {
    id: string;
    title: string;
    visible: boolean;
    body: ReactNode;
  }[] = [
    {
      id: "context",
      title: t.cases.context,
      visible: Boolean(text.context || text.problem),
      body: (
        <>
          {text.context ? <p className="case-lead">{text.context}</p> : null}
          {text.problem ? <p>{text.problem}</p> : null}
        </>
      ),
    },
    {
      id: "scope",
      title: t.cases.scope,
      visible: text.scope.length > 0 || text.features.length > 0,
      body: (
        <>
          {text.scope.length > 0 ? (
            <ul className="case-scope-list">
              {text.scope.map((item) => (
                <li key={item}>
                  <ArrowUpRight aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {text.features.length > 0 ? (
            <div className="case-features">
              <h3>{t.cases.featureStatus}</h3>
              <ul>
                {text.features.map((feature) => (
                  <li key={feature.title}>
                    <div>
                      <h4>{feature.title}</h4>
                      <span
                        className="technical"
                        data-feature-state={feature.state}
                      >
                        {labels[feature.state]}
                      </span>
                    </div>
                    <p>{feature.evidence}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </>
      ),
    },
    {
      id: "architecture",
      title: t.cases.approach,
      visible: text.architecture.length > 0 || record.stack.length > 0,
      body: (
        <div className="architecture-items">
          {text.architecture.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
          {record.stack.length > 0 ? (
            <>
              <h3 className="case-stack-title">{t.cases.stack}</h3>
              <ul className="technology-inline">
                {record.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      ),
    },
    {
      id: "decisions",
      title: t.cases.decisions,
      visible: text.decisions.length > 0,
      body: (
        <div className="architecture-items">
          {text.decisions.map((decision) => (
            <div key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.context}</p>
              <h4>{t.cases.alternatives}</h4>
              <ul>
                {decision.alternatives.map((alternative) => (
                  <li key={alternative}>{alternative}</li>
                ))}
              </ul>
              <h4>{t.cases.decision}</h4>
              <p>{decision.decision}</p>
              <h4>{t.cases.tradeoff}</h4>
              <p>{decision.tradeoff}</p>
              {decision.result ? <p>{decision.result}</p> : null}
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "boundaries",
      title: t.cases.boundaries,
      visible: Boolean(text.boundaries),
      body: <p>{text.boundaries}</p>,
    },
    {
      id: "results",
      title: t.cases.learning,
      visible: text.outcomes.length > 0 || text.learnings.length > 0,
      body: (
        <>
          {text.outcomes.length > 0 ? (
            <ul className="case-result-list">
              {text.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          ) : null}
          {text.learnings.map((learning) => (
            <p key={learning}>{learning}</p>
          ))}
        </>
      ),
    },
  ].filter((section) => section.visible);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={`case-page case-page--${project} outline-none`}
      data-route={`case-${project}`}
    >
      <Container>
        <div className="case-breadcrumb">
          <Button variant="editorialLink" asChild>
            <Link href={`${homePath(locale)}#projects`}>
              <ArrowLeft aria-hidden="true" />
              {t.cases.back}
            </Link>
          </Button>
          <span className="technical">{text.category}</span>
        </div>

        <section
          className="case-hero"
          aria-labelledby="case-title"
          data-reveal
        >
          <p className="section-label technical">
            <span className="label-line" aria-hidden="true" />
            {record.name} / {t.cases.overview}
          </p>
          <h1 id="case-title">
            {record.name}
            <span className="name-period">.</span>
          </h1>
          <h2>{text.title}</h2>
          <p>{text.description}</p>
        </section>

        <figure
          className="case-cover"
          data-reveal
          style={{ ["--reveal-delay" as string]: "70ms" }}
        >
          <ProjectMedia project={project} locale={locale} placement="case" />
          <figcaption className="technical">
            {mediaCaption(record.media, locale)}
          </figcaption>
        </figure>

        <div
          className="case-meta"
          data-reveal
          style={{ ["--reveal-delay" as string]: "110ms" }}
        >
          <div>
            <span className="technical">{t.cases.role}</span>
            <p>{text.role}</p>
          </div>
          <div>
            <span className="technical">{t.cases.status}</span>
            <p className="case-status">
              <span className="status-outline" aria-hidden="true" />
              {state.status}
            </p>
            {state.repository ? (
              <Button variant="editorialLink" asChild>
                <a
                  href={state.repository}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {t.cases.repository}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            ) : null}
            {state.demo ? (
              <Button variant="editorialLink" asChild>
                <a href={state.demo} target="_blank" rel="noreferrer noopener">
                  {t.cases.demo}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            ) : null}
          </div>
        </div>

        {isReview() && state.needsReview ? (
          <p className="case-validation">
            <Layers aria-hidden="true" />
            {t.cases.validation}
          </p>
        ) : null}

        <EvidenceGallery
          media={state.evidence}
          locale={locale}
          title={t.projects.evidence}
        />

        <div className="case-body">
          {sections.map((section, index) => (
            <section
              className="case-section"
              aria-labelledby={`case-${section.id}`}
              key={section.id}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${index * 60}ms` }}
            >
              <div>
                <span className="technical case-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 id={`case-${section.id}`}>{section.title}</h2>
              </div>
              <div>{section.body}</div>
            </section>
          ))}
        </div>

        {contact ? (
          <div className="case-contact">
            <Button variant="editorialLink" asChild>
              <a
                href={contact.href}
                target={contact.id === "email" ? undefined : "_blank"}
                rel="noreferrer noopener"
              >
                {t.cases.contact}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        ) : null}

        <Link
          className="next-case"
          href={projectPath(locale, nextProject)}
        >
          <span>
            <span className="technical">{t.cases.next}</span>
            <span className="next-case-name">
              {projectRecords[nextProject].name}
            </span>
          </span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </Container>
    </main>
  );
}
