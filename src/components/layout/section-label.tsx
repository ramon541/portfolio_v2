import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Section eyebrow — Lovable `SectionLabel` (`.section-label.technical` + `.label-line`).
 */
export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p className={cn("section-label technical", className)}>
      <span className="label-line" aria-hidden="true" />
      {children}
    </p>
  );
}
