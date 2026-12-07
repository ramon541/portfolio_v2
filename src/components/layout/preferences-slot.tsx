import type { ReactNode } from "react";

/**
 * Header tools slot for language + theme (TASK-017).
 * Placeholders reserve measure width so LOV-UX-004 collapse stays accurate.
 */
export function PreferencesSlot({ children }: { children?: ReactNode }) {
  return (
    <div className="preferences-slot" data-preferences-slot="">
      {children ?? (
        <>
          <span className="preferences-placeholder" aria-hidden />
          <span className="tool-divider" aria-hidden />
          <span className="preferences-placeholder" aria-hidden />
        </>
      )}
    </div>
  );
}
