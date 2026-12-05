import { Preferences } from "@/components/shared/preferences";
import type { Locale } from "@/content/portfolio";

export interface PreferencesSlotProps {
  locale: Locale;
  className?: string;
}

/**
 * Header slot filled by Preferences (TASK-016) — PT/EN + theme toggle.
 */
export function PreferencesSlot({ locale, className }: PreferencesSlotProps) {
  return <Preferences locale={locale} className={className} />;
}
