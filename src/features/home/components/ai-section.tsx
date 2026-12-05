import {
  Check,
  Code2,
  Compass,
  ScanSearch,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading } from "@/components/shared/heading";
import { copy, type Locale } from "@/content/portfolio";

/**
 * AI workflow organism — parity with Lovable `AISection` @ 91ca9ee…
 * (LOV-UI-014 / LOV-UI-031). Five steps + pillars; scroll reveal = TASK-028.
 */

const STEP_ICONS = [ScanSearch, Compass, Code2, ShieldCheck, Workflow] as const;

export function AISection({ locale }: { locale: Locale }) {
  const t = copy[locale].ai;

  return (
    <section id="ai" className="ai-band">
      <Container className="section">
        <div className="split-section">
          <Heading number="04" label={t.label} title={t.title} />
          <p className="section-description">{t.description}</p>
        </div>
        <div className="ai-workflow">
          {t.steps.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Code2;
            return (
              <div className="workflow-step" key={step}>
                <div className="step-top">
                  <span>0{i + 1}</span>
                  <Icon size={20} aria-hidden />
                </div>
                <h3>{step}</h3>
                <p>{t.details[i]}</p>
              </div>
            );
          })}
        </div>
        <div className="ai-foot">
          <p>{t.note}</p>
          <div>
            {t.pillars.map((pillar) => (
              <span key={pillar}>
                <Check size={14} aria-hidden />
                {pillar}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
