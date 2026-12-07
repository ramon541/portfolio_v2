import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

type ContainerOwnProps<T extends ElementType> = {
  as?: T;
  className?: string;
};

export type ContainerProps<T extends ElementType = "div"> =
  ContainerOwnProps<T> &
    Omit<ComponentPropsWithoutRef<T>, keyof ContainerOwnProps<T>>;

/**
 * Content width shell — Lovable `.portfolio-container` tokens (TASK-009).
 * `--container-max` 1200px; `--layout-gutter` stepped 16/20/32/48.
 */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Comp = as ?? "div";

  return (
    <Comp
      className={cn(
        "mx-auto w-full max-w-container px-layout-gutter",
        className,
      )}
      {...(props as ComponentPropsWithoutRef<typeof Comp>)}
    />
  );
}
