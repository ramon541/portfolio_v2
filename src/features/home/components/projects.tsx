import {
  ArrowUpRight,
  Check,
  Code2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Heading } from "@/components/shared/heading";
import { copy, type Locale } from "@/content/portfolio";
import { demoLabel, demoProjects } from "@/content/projects";

/**
 * Projects organism — parity with Lovable `Projects` @ 91ca9ee… (LOV-UI-011 / LOV-UI-028 / LOV-FUNC-002).
 * Pulse/Nexus illustrations are CSS+markup (no image assets). Scroll reveal = TASK-028.
 * Case pages: TASK-027 (`features/projects`).
 */
export function Projects({ locale }: { locale: Locale }) {
  const p = copy[locale].projects;

  return (
    <Container as="section" id="projects" className="section">
      <div className="heading-row">
        <Heading
          number="01"
          label={p.label}
          title={p.title}
          description={p.description}
        />
        <span className="section-side-note">01 — 02</span>
      </div>
      <div className="project-grid">
        {demoProjects.map((project, i) => {
          const content = project[locale];
          const href = `/${locale}/projects/${project.slug}`;

          return (
            <article
              className={`project-item project-${i}`}
              key={project.slug}
            >
              <Link
                className="project-visual"
                href={href}
                aria-label={`${p.cta} ${i + 1}`}
              >
                <span className="visual-meta">
                  {i === 0
                    ? "REACT NATIVE / EXPO"
                    : "ARCHITECTURE / SYSTEMS"}
                </span>
                {i === 0 ? (
                  <PulseDevice locale={locale} />
                ) : (
                  <NexusArchitecture />
                )}
                <span className="visual-pending">
                  <span className="pending-dot" />
                  {demoLabel(locale)}
                </span>
                <span className="visual-arrow">
                  <ArrowUpRight aria-hidden />
                </span>
              </Link>
              <div className="project-info">
                <p className="eyebrow">{content.category}</p>
                <h3>
                  {project.name} — {content.tagline}
                </h3>
                <p>{content.description}</p>
                <Link className="text-link" href={href}>
                  {locale === "pt" ? "Ver case" : "View case"}
                  <ArrowUpRight size={17} aria-hidden />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  );
}

function PulseDevice({ locale }: { locale: Locale }) {
  return (
    <div className="device-composition">
      <div className="device-back" />
      <div className="device-frame">
        <div className="device-island" />
        <div className="pulse-screen">
          <span className="pulse-name">
            pulse<span>•</span>
          </span>
          <span className="pulse-greeting">
            {locale === "pt" ? "Sua rotina, mais leve." : "Your day, in balance."}
          </span>
          <div className="pulse-ring">
            <span>3/5</span>
          </div>
          <span className="pulse-caption">
            {locale === "pt" ? "HÁBITOS DE HOJE" : "TODAY’S HABITS"}
          </span>
          <div className="pulse-habit">
            <Check size={8} aria-hidden />
            {locale === "pt" ? "Beber água" : "Drink water"}
          </div>
          <div className="pulse-habit">
            <Check size={8} aria-hidden />
            {locale === "pt" ? "Ler um pouco" : "Read a little"}
          </div>
          <div className="pulse-habit incomplete">
            <span>○</span>
            {locale === "pt" ? "Caminhar" : "Take a walk"}
          </div>
        </div>
      </div>
      <span className="device-cross">+</span>
    </div>
  );
}

function NexusArchitecture() {
  return (
    <div className="architecture-visual">
      <div className="architecture-node">
        <Layers aria-hidden />
        <span>UI</span>
      </div>
      <span className="node-line" />
      <div className="architecture-node">
        <Code2 aria-hidden />
        <span>DOMAIN</span>
      </div>
      <span className="node-line" />
      <div className="architecture-node">
        <ShieldCheck aria-hidden />
        <span>DATA</span>
      </div>
    </div>
  );
}
