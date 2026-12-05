import { cn } from "@/lib/utils";

/**
 * Layout slot for Preferences (PT/EN + theme) — TASK-016.
 * Reserves header chrome space without interactive controls.
 */
export interface PreferencesSlotProps {
  className?: string;
}

export function PreferencesSlot({ className }: PreferencesSlotProps) {
  return (
    <div
      className={cn("preferences preferences-slot", className)}
      data-slot="preferences"
      aria-hidden="true"
    />
  );
}
