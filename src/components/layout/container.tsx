import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

type ContainerOwnProps<T extends ElementType> = {
  /** Polymorphic root — Lovable applies `.container` on `div` or `section`. */
  as?: T;
  className?: string;
};

export type ContainerProps<T extends ElementType = "div"> =
  ContainerOwnProps<T> &
    Omit<ComponentPropsWithoutRef<T>, keyof ContainerOwnProps<T>>;

/**
 * Fluid content width — parity with Lovable `.container` (LOV-TOKEN-051).
 * Uses `--container-max` + `--layout-gutter` (not ad hoc px).
 */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Comp = as ?? "div";

  return (
    <Comp
      className={cn("layout-container", className)}
      {...(props as ComponentPropsWithoutRef<typeof Comp>)}
    />
  );
}
