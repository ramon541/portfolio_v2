import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

type SectionOwnProps<T extends ElementType> = {
  as?: T;
  className?: string;
};

export type SectionProps<T extends ElementType = "section"> =
  SectionOwnProps<T> &
    Omit<ComponentPropsWithoutRef<T>, keyof SectionOwnProps<T>>;

/** Semantic section shell — spacing tokens return with Lovable v2 layout tasks. */
export function Section<T extends ElementType = "section">({
  as,
  className,
  ...props
}: SectionProps<T>) {
  const Comp = as ?? "section";

  return (
    <Comp
      className={cn("w-full", className)}
      {...(props as ComponentPropsWithoutRef<typeof Comp>)}
    />
  );
}
