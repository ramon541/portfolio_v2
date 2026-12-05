import type { Metadata } from "next";

import { portfolioHead } from "@/content/metadata";
import type { Locale } from "@/content/portfolio";

/**
 * Root `/` title override — Lovable `src/routes/index.tsx` @ `91ca9ee…`
 * (portfolioHead PT description + custom title/og:title).
 */
export const ROOT_PORTFOLIO_TITLE =
  "Ramon Dias — Portfólio de Engenharia Mobile";

type PortfolioMetadataOptions = {
  casePage?: boolean;
  /** Overrides title + og:title (Lovable case/index head maps). */
  title?: string;
  /** Overrides description + og:description. */
  description?: string;
};

/**
 * Maps Lovable `portfolioHead` meta tags to the Next.js Metadata API.
 * No og:image / twitter:image — Lovable does not define them.
 */
export function createPortfolioMetadata(
  locale: Locale,
  options: PortfolioMetadataOptions = {},
): Metadata {
  const head = portfolioHead(locale, options.casePage ?? false);

  let title = "";
  let description = "";
  let ogLocale = locale === "pt" ? "pt_BR" : "en_US";
  let noindexFollow = false;

  for (const meta of head.meta) {
    if ("title" in meta && typeof meta.title === "string") {
      title = meta.title;
      continue;
    }
    if ("name" in meta && meta.name === "description") {
      description = meta.content;
      continue;
    }
    if ("property" in meta && meta.property === "og:locale") {
      ogLocale = meta.content;
      continue;
    }
    if ("name" in meta && meta.name === "robots") {
      noindexFollow = meta.content === "noindex, follow";
    }
  }

  if (options.title !== undefined) title = options.title;
  if (options.description !== undefined) description = options.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    ...(noindexFollow
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}
