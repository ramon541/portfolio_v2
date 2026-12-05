import { type Locale } from "./portfolio";

/**
 * Lovable SEO SSOT — `src/content/metadata.ts` @ `91ca9ee…`.
 * Next Metadata API adapter: `createPortfolioMetadata` in `@/lib/portfolio-metadata`.
 */
export function portfolioHead(locale: Locale, casePage = false) {
  const title = `${casePage ? (locale === "pt" ? "Estrutura do case — " : "Case study structure — ") : ""}Ramon Dias — ${locale === "pt" ? "Desenvolvimento Mobile e Engenharia de Software" : "Mobile Developer & Software Engineering"}`;
  const description =
    locale === "pt"
      ? "Desenvolvedor Mobile especializado em React Native, Expo e TypeScript, com foco em arquitetura, qualidade, segurança e engenharia potencializada por IA."
      : "Mobile Developer specializing in React Native, Expo, and TypeScript, focused on architecture, quality, security, and AI-powered engineering.";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:locale", content: locale === "pt" ? "pt_BR" : "en_US" },
      ...(casePage ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
  };
}
