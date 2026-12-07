import type { Metadata } from "next";

import type { Locale } from "@/config/locale";
import {
  portfolioMeta,
  type ProjectId,
} from "@/features/portfolio/content";
import { indexingPolicy } from "@/features/portfolio/presentation";

/**
 * Maps Lovable `portfolioMeta` (ba27f721…) to the Next.js Metadata API.
 * No og:image / twitter:image — Lovable does not define them.
 */
export function createPortfolioMetadata(
  page: "home" | ProjectId,
  locale: Locale,
): Metadata {
  const tags = portfolioMeta(page, locale);

  let title = "";
  let description = "";
  let robotsPolicy = indexingPolicy();

  for (const tag of tags) {
    if ("title" in tag && typeof tag.title === "string") {
      title = tag.title;
      continue;
    }
    if ("name" in tag && tag.name === "description") {
      description = tag.content;
      continue;
    }
    if ("name" in tag && tag.name === "robots") {
      robotsPolicy = tag.content;
    }
  }

  const normalized = robotsPolicy.toLowerCase();

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "en" ? "en_US" : "pt_BR",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: !normalized.includes("noindex"),
      follow: !normalized.includes("nofollow"),
    },
  };
}
