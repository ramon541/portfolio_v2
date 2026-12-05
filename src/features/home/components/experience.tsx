import { Plus } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading } from "@/components/shared/heading";
import { copy, type Locale } from "@/content/portfolio";

/**
 * Experience organism — parity with Lovable `Experience` @ 91ca9ee…
 * (LOV-UI-012 / LOV-UI-029). Native `<details>`/`<summary>` for expand/collapse.
 * Scroll reveal deferred to TASK-028.
 */
export function Experience({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const e = t.experience;

  return (
    <Container as="section" id="experience" className="section split-section">
      <Heading
        number="02"
        label={e.label}
        title={e.title}
        description={e.description}
      />
      <div className="timeline">
        <div className="timeline-point" />
        <span className="pending-label">{t.pending}</span>
        <h3>{e.pending}</h3>
        <p>{e.detail}</p>
        <details>
          <summary>
            {e.expand}
            <Plus size={16} aria-hidden />
          </summary>
          <ul>
            {e.fields.map((field) => (
              <li key={field}>{field}</li>
            ))}
          </ul>
        </details>
      </div>
    </Container>
  );
}
