import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

/**
 * Official typefaces (LOV-TOKEN-010–012).
 * CSS variables on `<html>` feed Tailwind `@theme` + base heading styles.
 * Weights mirror Lovable Google Fonts load: Inter 400–600, Space Grotesk 400–700,
 * JetBrains Mono 400–500 — covered by variable axes.
 */
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

/** Apply on `<html>` so tokenized `font-sans` / `font-display` / `font-mono` resolve. */
export const fontVariables = [
  fontSans.variable,
  fontDisplay.variable,
  fontMono.variable,
].join(" ");
