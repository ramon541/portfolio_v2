import { BookOpen, UserRound } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/layout/section-label";
import type { Locale } from "@/config/locale";
import { getContent } from "@/features/portfolio/content";
import { isReview } from "@/features/portfolio/presentation";

/**
 * About — Lovable `PortfolioHome` about-band @ 8007420…
 * Layout: photo | copy | principles (desktop); photo+copy then principles (tablet);
 * stacked (mobile). Photo slot is reserved placeholder until a real asset is approved
 * (Lovable B4a / about-photo.test — no fabricated src).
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
        </div>
        <div className="about-layout">
          <figure
            className="about-photo"
            data-reveal
            style={{ ["--reveal-delay" as string]: "40ms" }}
          >
            <div className="about-photo-frame" aria-hidden="true">
              <UserRound />
              <span className="technical">{t.about.photo}</span>
            </div>
            <figcaption>{t.about.photoPending}</figcaption>
          </figure>
          <div
            className="about-copy"
            data-reveal
            style={{ ["--reveal-delay" as string]: "100ms" }}
          >
            <h2 id="about-title">{t.about.title}</h2>
            <p className="about-intro">{t.about.intro}</p>
            <p className="about-body">{t.about.body}</p>
          </div>
          <div
            className="principle-list"
            data-reveal
            style={{ ["--reveal-delay" as string]: "160ms" }}
          >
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
        <div
          className="knowledge-row"
          data-reveal
          style={{ ["--reveal-delay" as string]: "80ms" }}
        >
          <BookOpen aria-hidden="true" />
          <h3>{t.about.knowledge}</h3>
          <p>{knowledgeCopy}</p>
        </div>
      </Container>
    </section>
  );
}
