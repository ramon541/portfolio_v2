import { ArrowUpRight, BookOpen } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/layout/section-label";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locale";
import portrait from "@/features/portfolio/assets/ramon-dias.webp";
import {
  featuredArticles,
  getContent,
  mediumProfile,
} from "@/features/portfolio/content";

export function AboutSection({ locale }: { locale: Locale }) {
  const t = getContent(locale);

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
                unoptimized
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
          <section className="knowledge-row" aria-labelledby="knowledge-title">
            <BookOpen aria-hidden="true" />
            <div>
              <h3 id="knowledge-title">{t.about.knowledge}</h3>
              <p className="knowledge-intro">{t.about.knowledgeText}</p>
            </div>
            <div className="knowledge-articles">
              <ul>
                {featuredArticles.map((article) => (
                  <li key={article.href}>
                    <a href={article.href} target="_blank" rel="noopener noreferrer">
                      {article[locale].title}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                    <p>{article[locale].description}</p>
                  </li>
                ))}
              </ul>
              <Button asChild variant="editorialLink">
                <a href={mediumProfile} target="_blank" rel="noopener noreferrer">
                  {t.about.allArticles}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </section>
        </div>
      </Container>
    </section>
  );
}
