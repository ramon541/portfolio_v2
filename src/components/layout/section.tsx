import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

type SectionOwnProps<T extends ElementType> = {
  /** Polymorphic root — Lovable uses `section` or inner `div.section`. */
  as?: T;
  className?: string;
};

export type SectionProps<T extends ElementType = "section"> =
  SectionOwnProps<T> &
    Omit<ComponentPropsWithoutRef<T>, keyof SectionOwnProps<T>>;

/**
 * Vertical section rhythm — parity with Lovable `.section` (LOV-TOKEN-053).
 * Padding from `--section-spacing` via `.section` / token ladder.
 */
export function Section<T extends ElementType = "section">({
  as,
  className,
  ...props
}: SectionProps<T>) {
  const Comp = as ?? "section";

  return (
    <Comp
      className={cn("section", className)}
      {...(props as ComponentPropsWithoutRef<typeof Comp>)}
    />
  );
}
