import { BookOpen } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/layout/section-label";
import type { Locale } from "@/config/locale";
import portrait from "@/features/portfolio/assets/ramon-dias.webp";
import { getContent } from "@/features/portfolio/content";
import { isReview } from "@/features/portfolio/presentation";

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
              <Image
                className="about-photo-frame"
                src={portrait}
                alt={t.about.photo}
                quality={90}
                sizes="(max-width: 389px) calc(100vw - 32px), (min-width: 768px) and (max-width: 1023px) 38vw, (min-width: 1024px) and (max-width: 1199px) 30vw, 360px"
              />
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
