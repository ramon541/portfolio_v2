import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";

/**
 * Official typefaces — brand kit ramon. v1 / Lovable Portfólio v2.
 * CSS variables align with `ramon.tokens.css` (`--ramon-font-*`).
 */
export const fontSans = Geist({
  subsets: ["latin"],
  variable: "--ramon-font-body",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--ramon-font-display",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--ramon-font-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

/** Apply on `<html>` so brand + Tailwind font tokens resolve. */
export const fontVariables = [
  fontSans.variable,
  fontDisplay.variable,
  fontMono.variable,
].join(" ");
