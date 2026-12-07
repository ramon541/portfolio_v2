"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { isLocale } from "@/config/locale";
import {
  portfolioSections,
  visibleSection,
  type SectionId,
} from "@/features/portfolio/navigation";

function isHomePath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return true;
  return segments.length === 1 && isLocale(segments[0]);
}

function isProjectPath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  return (
    segments.length >= 2 &&
    isLocale(segments[0]) &&
    segments[1] === "projects"
  );
}

function pathActiveSection(pathname: string): SectionId | null {
  if (isHomePath(pathname)) return null;
  return isProjectPath(pathname) ? "projects" : null;
}

/**
 * Active nav section — Lovable `useActiveSection` @ ba27f721…
 * Reading line = header bottom + 32px (LOV-UX-002).
 */
export function useActiveSection(): SectionId | null {
  const pathname = usePathname();
  const [active, setActive] = useState<SectionId | null>(() =>
    pathActiveSection(pathname),
  );

  useEffect(() => {
    if (!isHomePath(pathname)) {
      queueMicrotask(() => setActive(pathActiveSection(pathname)));
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const line =
        (document.querySelector(".site-header")?.getBoundingClientRect()
          .bottom ?? 88) + 32;
      const sections = portfolioSections.flatMap((id) => {
        const element = document.getElementById(id);
        if (!element) return [];
        const bounds = element.getBoundingClientRect();
        return [{ id, top: bounds.top, bottom: bounds.bottom }];
      });
      setActive(visibleSection(sections, line));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const layout = new ResizeObserver(schedule);
    layout.observe(document.body);
    const mounts = new MutationObserver(schedule);
    mounts.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      layout.disconnect();
      mounts.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return active;
}
