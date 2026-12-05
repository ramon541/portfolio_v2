"use client";

import type { ReactNode } from "react";

import type { Locale } from "@/content/portfolio";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

/**
 * Client boundary for `main#main` + IntersectionObserver scroll reveal
 * (Lovable `Portfolio` + `useScrollReveal` @ 91ca9ee…).
 */
export function ScrollRevealMain({
  locale,
  className,
  children,
}: {
  locale: Locale;
  className?: string;
  children: ReactNode;
}) {
  const revealRef = useScrollReveal(locale);

  return (
    <main
      id="main"
      ref={revealRef}
      className={cn(className)}
      tabIndex={-1}
    >
      {children}
    </main>
  );
}
