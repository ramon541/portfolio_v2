import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

const gapClass = {
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  6: "gap-6",
  8: "gap-8",
  section: "gap-section",
  grid: "gap-grid-gap",
} as const;

type StackGap = keyof typeof gapClass;

type StackOwnProps<T extends ElementType> = {
  as?: T;
  className?: string;
  gap?: StackGap;
  horizontal?: boolean;
};

export type StackProps<T extends ElementType = "div"> = StackOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof StackOwnProps<T>>;

/**
 * Simple flex stack — vertical by default; gap from spacing scale / layout tokens.
 */
export function Stack<T extends ElementType = "div">({
  as,
  className,
  gap = 4,
  horizontal = false,
  ...props
}: StackProps<T>) {
  const Comp = as ?? "div";

  return (
    <Comp
      className={cn(
        "flex",
        horizontal ? "flex-row" : "flex-col",
        gapClass[gap],
        className,
      )}
      {...(props as ComponentPropsWithoutRef<typeof Comp>)}
    />
  );
}
