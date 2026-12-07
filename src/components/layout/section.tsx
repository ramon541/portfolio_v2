import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

const spacingClass = {
  none: "",
  y: "py-section",
  projects: "pt-section-start pb-section-end",
} as const;

type SectionSpacing = keyof typeof spacingClass;

type SectionOwnProps<T extends ElementType> = {
  as?: T;
  className?: string;
  /** Vertical rhythm from TASK-009 responsive tokens. */
  spacing?: SectionSpacing;
};

export type SectionProps<T extends ElementType = "section"> =
  SectionOwnProps<T> &
    Omit<ComponentPropsWithoutRef<T>, keyof SectionOwnProps<T>>;

/**
 * Semantic section shell — Lovable section bands; spacing via responsive tokens.
 */
export function Section<T extends ElementType = "section">({
  as,
  className,
  spacing = "none",
  ...props
}: SectionProps<T>) {
  const Comp = as ?? "section";

  return (
    <Comp
      className={cn("w-full", spacingClass[spacing], className)}
      {...(props as ComponentPropsWithoutRef<typeof Comp>)}
    />
  );
}
