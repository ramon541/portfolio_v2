import type { MetadataRoute } from "next";

import { projectPath } from "@/config/locale";
import { absoluteUrl, getSiteUrl } from "@/config/site";
import { projectIds } from "@/features/portfolio/content";

/**
 * App Router sitemap — routes prepared for production indexing.
 * Origin from `NEXT_PUBLIC_SITE_URL` (fallback localhost); never Lovable preview.
 * Indexability still gated by presentation mode + robots.txt (DEC-V2-011).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  const homeLanguages = {
    "pt-BR": absoluteUrl("/"),
    en: absoluteUrl("/en"),
    "x-default": absoluteUrl("/"),
  };

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: homeLanguages },
    },
  ];

  for (const project of projectIds) {
    const pt = absoluteUrl(projectPath("pt", project));
    const en = absoluteUrl(projectPath("en", project));
    entries.push({
      url: pt,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": pt,
          en,
          "x-default": pt,
        },
      },
    });
  }

  return entries;
}
