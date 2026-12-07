import { Preferences } from "@/components/shared/preferences";
import { PreferencesSlot } from "@/components/layout/preferences-slot";
import type { Locale } from "@/config/locale";

/** Isolated Preferences mount for CDP smoke (also wired in Header). */
export function PreferencesSmoke({ locale }: { locale: Locale }) {
  return (
    <div data-smoke="preferences" className="border-border border-t py-8">
      <p className="technical text-muted-foreground mb-4">
        Preferences smoke — language + theme (LOV-UX-005/006)
      </p>
      <div className="header-tools inline-flex">
        <PreferencesSlot>
          <Preferences locale={locale} />
        </PreferencesSlot>
      </div>
    </div>
  );
}
