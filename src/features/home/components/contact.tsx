import { ArrowUpRight, Mail } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Heading } from "@/components/shared/heading";
import { Button } from "@/components/ui/button";
import { copy, profile, type Locale } from "@/content/portfolio";

import {
  ContactGitHubPending,
  ContactLinkedInPending,
} from "./contact-pending";

/**
 * Contact organism — parity with Lovable `Contact` @ 91ca9ee…
 * (LOV-UI-017 / LOV-UI-034 / LOV-UX-010). mailto CTA + visible email;
 * LinkedIn/GitHub via PendingButton (no invented URLs). No form (DEC-005).
 * Scroll reveal deferred to TASK-028.
 */
export function Contact({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const mailto = `mailto:${profile.email}`;

  return (
    <section id="contact" className="contact-band">
      <Container className="section">
        <Heading
          number="07"
          label={t.contact.label}
          title={t.contact.title}
          description={t.contact.description}
        />
        <div className="contact-actions">
          <Button size="lg" asChild>
            <a href={mailto}>
              <Mail aria-hidden />
              {t.contact.cta}
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
          <ContactLinkedInPending
            label={t.contact.linkedin}
            message={t.linksPending}
          />
        </div>
        <div className="contact-meta">
          <a className="contact-email" href={mailto}>
            <Mail size={15} aria-hidden />
            {profile.email}
          </a>
          <ContactGitHubPending message={t.linksPending} />
        </div>
      </Container>
    </section>
  );
}
