import { ArrowDown, ArrowRight, ArrowUpRight, FileText } from "lucide-react";

import { Container } from "@/components/layout/container";
import { EvolutionLines } from "@/components/shared/graphics";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locale";
import { ContactSection } from "@/features/portfolio/components/contact-section";
import { ExperienceSection } from "@/features/portfolio/components/experience-section";
import { ExpertiseSection } from "@/features/portfolio/components/expertise-section";
import { ProjectsSection } from "@/features/portfolio/components/projects-section";
import { getContactHref } from "@/features/portfolio/contacts";
import { getContent } from "@/features/portfolio/content";

/**
 * Hero — Lovable `PortfolioHome` hero block @ ba27f721…
 * Copy from content.ts; Evolution Lines from TASK-014; CTAs → #projects / #contact.
 */
export function HeroSection({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const whatsAppHref = getContactHref("whatsapp", locale);
  const resumeHref = getContactHref("resume", locale);

  return (
    <section
      className="hero-section portfolio-container mx-auto w-full max-w-container px-layout-gutter"
      aria-labelledby="hero-title"
      data-section="hero"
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
          {whatsAppHref ? (
            <a
              className="hero-whatsapp"
              href={whatsAppHref}
              target="_blank"
              rel="noreferrer noopener"
            >
              <WhatsAppIcon />
              WhatsApp
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </div>
        <div className="hero-art">
          <EvolutionLines />
          <p className="hero-art-signature" aria-label={t.hero.signature}>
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

/** Inline WhatsApp glyph — avoids new dep; parity FaWhatsapp silhouette. */
function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/** Home body with Hero + Projects + Experience + Expertise + Contact + About stub (TASK-024). */
export function PortfolioHome({ locale }: { locale: Locale }) {
  const nav = getContent(locale).nav;

  return (
    <main id="main-content" tabIndex={-1} className="outline-none" data-page="home">
      <HeroSection locale={locale} />
      <ProjectsSection locale={locale} />
      <ExperienceSection locale={locale} />
      <ExpertiseSection locale={locale} />
      <Container
        as="section"
        id="about"
        className="min-h-[50vh] border-t border-border py-16"
        aria-label={nav.about}
        data-section-stub="about"
      >
        <h2 className="text-2xl font-medium text-foreground">{nav.about}</h2>
      </Container>
      <ContactSection locale={locale} />
    </main>
  );
}
