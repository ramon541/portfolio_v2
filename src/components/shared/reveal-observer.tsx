"use client";

import { useEffect } from "react";

/**
 * Progressive scroll reveal — low/medium intensity.
 * Marks `html.reveal-ready` only after evaluating above-the-fold nodes,
 * so content stays visible without JS and avoids a hide flash.
 */
export function RevealObserver() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (nodes.length === 0) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const reveal = (node: HTMLElement) => {
      node.classList.add("is-revealed");
    };

    if (reduceMotion) {
      nodes.forEach(reveal);
      document.documentElement.classList.add("reveal-ready");
      return;
    }

    const fold = window.innerHeight * 0.92;
    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top < fold) {
        reveal(node);
      }
    });
    document.documentElement.classList.add("reveal-ready");

    const pending = nodes.filter((node) => !node.classList.contains("is-revealed"));
    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          reveal(target);
          observer.unobserve(target);
        }
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -6% 0px",
      },
    );

    pending.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return null;
}
