/**
 * Portfolio section anchors — LOV-UX-001.
 * Same order as `copy[locale].nav` (PT/EN labels in content).
 */
export const sectionIds = [
  "projects",
  "experience",
  "skills",
  "about",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];
