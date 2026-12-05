"use client";

import { PendingButton } from "@/components/shared/pending-button";
import { Github, Linkedin } from "@/components/shared/social-icons";

/**
 * Contact pending CTAs — client boundary for brand icons
 * (Server Components cannot pass function components to Client Components).
 * Parity with Lovable Contact LinkedIn / GitHub PendingButtons @ 91ca9ee…
 */
export function ContactLinkedInPending({
  label,
  message,
}: {
  label: string;
  message: string;
}) {
  return (
    <PendingButton label={label} message={message} icon={Linkedin} />
  );
}

export function ContactGitHubPending({ message }: { message: string }) {
  return <PendingButton label="GitHub" message={message} icon={Github} />;
}
