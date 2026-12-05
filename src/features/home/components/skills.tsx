import { Compass, Layers, MessageSquare, ScanSearch } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading } from "@/components/shared/heading";
import { copy, type Locale } from "@/content/portfolio";

/**
 * Skills organism — parity with Lovable `Skills` @ 91ca9ee…
 * (LOV-UI-015 / LOV-UI-032). Four competencies + tags; scroll reveal = TASK-028.
 */

const SKILL_ICONS = [MessageSquare, ScanSearch, Compass, Layers] as const;

export function Skills({ locale }: { locale: Locale }) {
  const t = copy[locale].skills;

  return (
    <Container as="section" id="skills" className="section">
      <Heading
        number="05"
        label={t.label}
        title={t.title}
        description={t.description}
      />
      <div className="skills-grid">
        {t.names.map((name, i) => {
          const Icon = SKILL_ICONS[i] ?? Layers;
          return (
            <article className="skill-item" key={name}>
              <div className="skill-index">
                <span>0{i + 1}</span>
                <Icon size={21} aria-hidden />
              </div>
              <h3>{name}</h3>
              <p>{t.text[i]}</p>
              <div className="skill-tags">
                {t.tags[i]?.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  );
}
