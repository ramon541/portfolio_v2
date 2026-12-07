import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";

/**
 * Tipografia oficial (SSOT) — brand kit ramon. v1 + Lovable Portfólio v2.
 *
 * Famílias:
 * - Space Grotesk → display (headings / identificação hero, ex. `#hero-title`)
 * - Geist → corpo
 * - Geist Mono → labels técnicos
 *
 * Define `--ramon-font-*` no `<html>` via className do `next/font`
 * (`@theme` mapeia para `font-sans|display|mono`). Sem Inter / JetBrains.
 *
 * Perf (TASK-031): self-host + `display: "swap"` + `adjustFontFallback`
 * (métricas de fallback → menos CLS). As três famílias entram no root layout
 * (body / headings / labels técnicos) — preload default mantido.
 */

/** Corpo — Geist */
export const fontBody = Geist({
  subsets: ["latin"],
  variable: "--ramon-font-body",
  display: "swap",
  adjustFontFallback: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/** Display — Space Grotesk (Lovable: h1–h3 + usos explícitos; hero `#hero-title`) */
export const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--ramon-font-display",
  display: "swap",
  adjustFontFallback: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/** Técnica — Geist Mono */
export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--ramon-font-mono",
  display: "swap",
  adjustFontFallback: true,
  fallback: ["ui-monospace", "monospace"],
});

/** Alias semântico: corpo = sans da marca */
export const fontSans = fontBody;

/** Aplicar no `<html>` para resolver tokens + utilitários Tailwind. */
export const fontVariables = [
  fontBody.variable,
  fontDisplay.variable,
  fontMono.variable,
].join(" ");
