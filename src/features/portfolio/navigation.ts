import { homePath, type Locale } from "@/config/locale";

/**
 * Portfolio section ids — Lovable `navigation.ts` @ ba27f721…
 */

export const portfolioSections = [
  "projects",
  "experience",
  "expertise",
  "about",
  "contact",
] as const;

export type SectionId = (typeof portfolioSections)[number];

export function visibleSection(
  sections: { id: SectionId; top: number; bottom: number }[],
  readingLine: number,
): SectionId | null {
  return (
    sections.find(
      (section) => section.top <= readingLine && section.bottom > readingLine,
    )?.id ?? null
  );
}

export function homeBase(locale: Locale, pathname: string): string {
  if (pathname === "/pt" || pathname.startsWith("/pt/")) return "/pt";
  return homePath(locale);
}

export function isHomePathname(pathname: string, base: string): boolean {
  return pathname === base || pathname === `${base}/`;
}

export function scrollToDestination(destination: SectionId | "top", base: string) {
  const href = destination === "top" ? base : `${base}#${destination}`;
  const { pathname, search, hash } = window.location;
  if (href !== `${pathname}${search}${hash}`) {
    window.history.pushState(null, "", href);
  }
  // Let the mobile menu release its scroll lock before scrolling.
  requestAnimationFrame(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduceMotion ? "instant" : "smooth";
    document
      .getElementById(destination)
      ?.scrollIntoView({ behavior, block: "start" });
  });
}

export function navigateHome(
  event: { preventDefault(): void },
  base: string,
) {
  if (isHomePathname(window.location.pathname, base)) {
    event.preventDefault();
    scrollToDestination("top", base);
  }
}
