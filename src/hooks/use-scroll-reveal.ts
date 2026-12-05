"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll reveal — parity with Lovable `use-scroll-reveal.ts` @ 91ca9ee…
 * (LOV-UX-007). Observes section targets under a root ref; skips when
 * `prefers-reduced-motion: reduce`.
 */
const revealTargets = [
  ".section-heading",
  ".project-item",
  ".timeline",
  ".group-caption",
  ".tech-item",
  ".stack-lower > div",
  ".workflow-step",
  ".ai-foot",
  ".skill-item",
  ".about-art",
  ".about-text",
  ".contact-actions",
  ".contact-meta",
].join(",");

export function useScrollReveal(language: string) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(revealTargets),
    );
    let observer: IntersectionObserver | undefined;

    function reset() {
      observer?.disconnect();
      elements.forEach((element) => {
        element.removeAttribute("data-reveal");
        element.removeAttribute("data-reveal-delay");
      });
    }

    function initialize() {
      reset();
      if (motion.matches) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.setAttribute("data-reveal", "visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0, rootMargin: "0px 0px -64px 0px" },
      );

      elements.forEach((element) => {
        // Keep the current viewport and direct anchor destinations immediately readable.
        if (element.getBoundingClientRect().top < window.innerHeight) return;

        const siblings = element.parentElement?.querySelectorAll(
          ":scope > .tech-item, :scope > .workflow-step, :scope > .skill-item, :scope > .project-item",
        );
        const index = siblings ? Array.from(siblings).indexOf(element) : 0;
        element.setAttribute(
          "data-reveal-delay",
          String(Math.max(0, index) % 5),
        );
        element.setAttribute("data-reveal", "pending");
        observer?.observe(element);
      });
    }

    initialize();
    motion.addEventListener("change", initialize);
    return () => {
      reset();
      motion.removeEventListener("change", initialize);
    };
  }, [language]);

  return ref;
}
