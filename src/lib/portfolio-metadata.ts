import type { Metadata } from "next";

import { homePath, projectPath, type Locale } from "@/config/locale";
import {
  portfolioMeta,
  projectRecords,
  type ProjectId,
} from "@/features/portfolio/content";
import { indexingPolicy } from "@/features/portfolio/presentation";
import { approvedMedia } from "@/features/portfolio/project-state";

function homeCanonical(locale: Locale): string {
  return homePath(locale);
}

function caseCanonical(locale: Locale, project: ProjectId): string {
  return projectPath(locale, project);
}

/**
 * Maps Lovable `portfolioMeta` (ba27f721…) to the Next.js Metadata API.
 * Canonical / hreflang via site `metadataBase` + relative paths (TASK-036).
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
  const cover = page === "home" ? null : approvedMedia(projectRecords[page].media);
  const images = cover
    ? [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt[locale] }]
    : undefined;
  const canonical =
    page === "home" ? homeCanonical(locale) : caseCanonical(locale, page);
  const languages =
    page === "home"
      ? {
          "pt-BR": "/",
          en: "/en",
          "x-default": "/",
        }
      : {
          "pt-BR": caseCanonical("pt", page),
          en: caseCanonical("en", page),
          "x-default": caseCanonical("pt", page),
        };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "en" ? "en_US" : "pt_BR",
      url: canonical,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
    robots: {
      index: !normalized.includes("noindex"),
      follow: !normalized.includes("nofollow"),
    },
  };
}
