"use client";

import { PendingButton } from "@/components/shared/pending-button";
import { Github, Linkedin } from "@/components/shared/social-icons";

/**
 * Hero social pending CTAs — client boundary so brand icons stay local
 * (Server Components cannot pass function components to Client Components).
 */
export function HeroSocial({ linksPending }: { linksPending: string }) {
  return (
    <div className="hero-social">
      <PendingButton label="GitHub" message={linksPending} icon={Github} />
      <PendingButton label="LinkedIn" message={linksPending} icon={Linkedin} />
    </div>
  );
}
