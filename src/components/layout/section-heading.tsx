import type { ReactNode } from "react";

import { SectionLabel } from "@/components/layout/section-label";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: ReactNode;
  title: ReactNode;
  titleId?: string;
  description?: ReactNode;
  className?: string;
};

/**
 * Section intro — Lovable `.section-heading` (label + h2 + optional description).
 */
export function SectionHeading({
  label,
  title,
  titleId,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("section-heading", className)}>
      <div>
        <SectionLabel>{label}</SectionLabel>
        <h2 id={titleId}>{title}</h2>
      </div>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
