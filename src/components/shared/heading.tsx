import { cn } from "@/lib/utils";

export interface HeadingProps {
  /** Section index, e.g. `"01"`. */
  number: string;
  /** Eyebrow label after the slash. */
  label: string;
  /** Section title (`h2`; supports `\n` via `white-space: pre-line`). */
  title: string;
  /** Optional supporting copy. */
  description?: string;
  className?: string;
}

/**
 * Section heading block — parity with Lovable `Heading` (LOV-UI-025).
 * Markup: `.section-heading` > `.eyebrow` + `h2` + optional `.section-description`.
 */
export function Heading({
  number,
  label,
  title,
  description,
  className,
}: HeadingProps) {
  return (
    <div className={cn("section-heading", className)}>
      <p className="eyebrow">
        <span>{number}</span> / {label}
      </p>
      <h2>{title}</h2>
      {description ? (
        <p className="section-description">{description}</p>
      ) : null}
    </div>
  );
}
