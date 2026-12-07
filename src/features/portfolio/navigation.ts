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
