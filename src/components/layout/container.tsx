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
 * Content width shell — max 1200px (Lovable v2 / brand layout).
 * Fine-grained gutters/tokens arrive with TASK-009 / TASK-013.
 */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Comp = as ?? "div";

  return (
    <Comp
      className={cn("mx-auto w-full max-w-[1200px] px-6", className)}
      {...(props as ComponentPropsWithoutRef<typeof Comp>)}
    />
  );
}
