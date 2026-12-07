import type { Locale } from "@/config/locale";

/**
 * Experience model — Lovable `experience.ts` @ ba27f721…
 * No dates, employers or milestones inferred from narrative copy.
 */

export type ExperienceEntry = {
  id: string;
  approved: boolean;
  role: Record<Locale, string>;
  company: string | null;
  start: string | null;
  end: string | "current" | null;
  responsibilities: Record<Locale, string[]>;
  evidence: Record<Locale, string[]>;
};

export const professionalExperience: ExperienceEntry[] = [];

export function verifiedExperience(
  entries = professionalExperience,
): ExperienceEntry[] {
  return entries.filter((entry) => {
    if (!entry.approved || !entry.start || !entry.end) return false;
    const validDate = (value: string) =>
      /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
    return (
      validDate(entry.start) &&
      (entry.end === "current" ||
        (validDate(entry.end) && entry.end >= entry.start))
    );
  });
}
