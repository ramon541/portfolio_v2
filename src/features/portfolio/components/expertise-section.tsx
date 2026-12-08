import { Code2, Network, Smartphone, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";

import { SectionLabel } from "@/components/layout/section-label";
import type { Locale } from "@/config/locale";
import { getContent } from "@/features/portfolio/content";

const expertiseIcons: LucideIcon[] = [Smartphone, Network, Code2];

/**
 * Expertise — Lovable `PortfolioHome` expertise block @ ba27f721…
 * Asymmetric grid: Mobile core + Full Stack + Infra; tech lists from content SSOT.
 */
export function ExpertiseSection({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <section
      id="expertise"
      className="expertise-section portfolio-container mx-auto w-full max-w-container px-layout-gutter"
      aria-labelledby="expertise-title"
      data-section="expertise"
    >
      <div className="expertise-heading" data-reveal>
        <div>
          <SectionLabel>{t.expertise.label}</SectionLabel>
          <h2 id="expertise-title">{t.expertise.title}</h2>
        </div>
        <p className="technical">{t.expertiseMeta}</p>
      </div>
      <div className="expertise-grid">
        {t.expertise.groups.map((group, index) => {
          const Icon = expertiseIcons[index] ?? Code2;
          const isCore = index === 0;

          return (
            <div
              className={`expertise-column expertise-column--${index + 1}${isCore ? " expertise-core" : ""}`}
              key={group.title}
              data-reveal
              style={
                { "--reveal-delay": `${80 + index * 70}ms` } as CSSProperties
              }
            >
              <Icon className="expertise-icon" aria-hidden="true" />
              <p className="technical expertise-subtitle">{group.subtitle}</p>
              <h3>{group.title}</h3>
              <p className="expertise-text">{group.text}</p>
              <ul>
                {group.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
