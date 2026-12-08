import { BookOpen } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/layout/section-label";
import type { Locale } from "@/config/locale";
import { getContent } from "@/features/portfolio/content";
import { isReview } from "@/features/portfolio/presentation";

/**
 * About — Lovable `PortfolioHome` about-band @ 8007420…
 * Photo slot remains a reserved placeholder until a real asset is approved
 * (no fabricated portrait). Pending copy is sr-only; frame reads intentional.
 */
export function AboutSection({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const knowledgeCopy = isReview()
    ? t.about.knowledgeText
    : locale === "en"
      ? "Internal initiatives on SOLID, mobile security and productivity are part of my engineering practice."
      : "Iniciativas internas sobre SOLID, segurança mobile e produtividade fazem parte da minha prática de engenharia.";

  return (
    <section
      id="about"
      className="about-band"
      aria-labelledby="about-title"
      data-section="about"
    >
      <Container>
        <div data-reveal>
          <SectionLabel>{t.about.label}</SectionLabel>
          <div className="about-layout">
            <figure className="about-photo">
              <div
                className="about-photo-frame about-photo-frame--reserved"
                role="img"
                aria-label={t.about.photoPending}
              >
                <span className="about-photo-mark" aria-hidden="true" />
                <span className="technical">{t.about.photo}</span>
              </div>
              <figcaption className="sr-only">{t.about.photoPending}</figcaption>
            </figure>
            <div className="about-copy">
              <h2 id="about-title">{t.about.title}</h2>
              <p className="about-intro">{t.about.intro}</p>
              <p className="about-body">{t.about.body}</p>
            </div>
            <div className="principle-list">
              {t.about.principles.map((item, index) => (
                <div className="principle" key={item.title}>
                  <span className="technical">{`0${index + 1}`}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="knowledge-row">
            <BookOpen aria-hidden="true" />
            <h3>{t.about.knowledge}</h3>
            <p>{knowledgeCopy}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
