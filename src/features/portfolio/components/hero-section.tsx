import { ArrowDown, ArrowRight, ArrowUpRight, FileText } from "lucide-react";

import { EvolutionLines } from "@/components/shared/graphics";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locale";
import { ContactSection } from "@/features/portfolio/components/contact-section";
import { ExperienceSection } from "@/features/portfolio/components/experience-section";
import { AboutSection } from "@/features/portfolio/components/about-section";
import { ExpertiseSection } from "@/features/portfolio/components/expertise-section";
import { ProjectsSection } from "@/features/portfolio/components/projects-section";
import { getContactHref } from "@/features/portfolio/contacts";
import { getContent } from "@/features/portfolio/content";

/**
 * Hero — Lovable `PortfolioHome` hero block @ ba27f721…
 * CTAs → #projects / #contact. WhatsApp vive só em Contato (UI refinement).
 * Resume aparece quando configurado.
 */
export function HeroSection({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const resumeHref = getContactHref("resume", locale);

  return (
    <section
      className="hero-section portfolio-container mx-auto w-full max-w-container px-layout-gutter"
      aria-labelledby="hero-title"
      data-section="hero"
      data-enter
    >
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow technical">
            <span className="hero-marker" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="type-display">
            Ramon Dias<span className="name-period">.</span>
          </h1>
          <div className="hero-position">
            <p className="hero-role">{t.hero.role}</p>
            <p className="hero-specialty">{t.hero.specialty}</p>
          </div>
          <p className="hero-description">{t.hero.description}</p>
          <div className="hero-actions">
            <Button variant="editorial" size="lg" asChild>
              <a href="#projects">
                {t.hero.projects}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button variant="editorialOutline" size="lg" asChild>
              <a href="#contact">
                {t.hero.contact}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
          {resumeHref ? (
            <Button variant="editorialLink" asChild>
              <a href={resumeHref} target="_blank" rel="noreferrer noopener">
                <FileText aria-hidden="true" />
                {t.contact.resume}
              </a>
            </Button>
          ) : null}
        </div>
        <div className="hero-art">
          <EvolutionLines />
          <p className="hero-art-signature">
            <span>Engineering</span>
            <span>evolution.</span>
          </p>
        </div>
      </div>
      <div className="hero-bottom">
        <p className="technical">{t.hero.focus}</p>
        <a className="hero-scroll" href="#projects">
          <span className="technical">{t.hero.scroll}</span>
          <ArrowDown aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/** Home body with Hero + Projects + Experience + Expertise + About + Contact. */
export function PortfolioHome({ locale }: { locale: Locale }) {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none" data-page="home">
      <HeroSection locale={locale} />
      <ProjectsSection locale={locale} />
      <ExperienceSection locale={locale} />
      <ExpertiseSection locale={locale} />
      <AboutSection locale={locale} />
      <ContactSection locale={locale} />
    </main>
  );
}
