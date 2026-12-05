import { Container } from "@/components/layout/container";
import { Brand } from "@/components/shared/brand";
import { Heading } from "@/components/shared/heading";
import { PendingButton } from "@/components/shared/pending-button";
import { copy, type Locale } from "@/content/portfolio";

/**
 * About organism — parity with Lovable `About` @ 91ca9ee…
 * (LOV-UI-016 / LOV-UI-033). Art panel + paragraphs + resume PendingButton.
 * Scroll reveal deferred to TASK-028.
 */
export function About({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <Container as="section" id="about" className="section">
      <Heading number="06" label={t.about.label} title={t.about.title} />
      <div className="about-grid">
        <div className="about-art">
          <Brand mark />
          <div>
            <span>RAMON DIAS</span>
            <span>MOBILE DEVELOPER</span>
          </div>
          <span className="about-plus">+</span>
        </div>
        <div className="about-text">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <PendingButton label={t.resume} message={t.resumePending} />
        </div>
      </div>
    </Container>
  );
}
