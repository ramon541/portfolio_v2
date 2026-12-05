"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import { ArrowUpRight, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PendingIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface PendingButtonProps {
  /** Visible button label (e.g. resume / GitHub / LinkedIn). */
  label: string;
  /** Inline status message shown when the control is toggled open. */
  message: string;
  /** Leading icon; defaults to FileText (currículo). */
  icon?: PendingIcon;
  className?: string;
}

/**
 * Shared pending CTA — parity with Lovable `PendingButton` (LOV-UI-026 / LOV-UX-009).
 * Used when profile.github / linkedin / resume are null (DEC-004); does not invent URLs.
 */
export function PendingButton({
  label,
  message,
  icon: Icon = FileText,
  className,
}: PendingButtonProps) {
  const [visible, setVisible] = useState(false);

  return (
    <span className={cn("pending-control", className)}>
      <Button
        type="button"
        variant="ghost"
        aria-expanded={visible}
        onClick={() => setVisible((open) => !open)}
      >
        <Icon aria-hidden />
        {label}
        <ArrowUpRight aria-hidden />
      </Button>
      {visible ? (
        <span className="pending-message" role="status">
          {message}
        </span>
      ) : null}
    </span>
  );
}
