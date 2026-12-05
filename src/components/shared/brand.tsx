import { cn } from "@/lib/utils";

/**
 * Brand mark / wordmark — parity with Lovable `brand.tsx` @ 91ca9ee…
 * Assets: `public/brand/*` (TASK-002). Theme color via `--logo-filter` (TASK-006).
 */
const BRAND_WORDMARK = {
  src: "/brand/ramon-wordmark.svg",
  alt: "ramon.",
  width: 939,
  height: 186,
} as const;

const BRAND_MARK = {
  src: "/brand/ramon-monogram.svg",
  alt: "RD — Ramon Dias",
  width: 683,
  height: 584,
} as const;

export interface BrandProps {
  /** When true, renders the monogram mark; otherwise the wordmark. */
  mark?: boolean;
  className?: string;
}

export function Brand({ mark = false, className }: BrandProps) {
  const asset = mark ? BRAND_MARK : BRAND_WORDMARK;

  return (
    // Native img: SVG + CSS `filter: var(--logo-filter)` (next/image deferred to TASK-031)
    // eslint-disable-next-line @next/next/no-img-element -- intentional; filter + SVG parity with Lovable
    <img
      className={cn("brand", mark ? "brand-mark" : "brand-wordmark", className)}
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
    />
  );
}
