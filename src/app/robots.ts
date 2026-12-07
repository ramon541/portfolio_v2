import type { MetadataRoute } from "next";

import { getSiteUrl, isSiteUrlConfigured } from "@/config/site";
import { isReview } from "@/features/portfolio/presentation";

/**
 * robots.txt — aligned to presentation mode (DEC-V2-011).
 * `review` (default): Disallow all (parity noindex).
 * `public`: Allow + Sitemap when a real origin is configured via env.
 */
export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  const sitemap = `${base}/sitemap.xml`;

  if (isReview()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap,
    };
  }

  const result: MetadataRoute.Robots = {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap,
  };

  if (isSiteUrlConfigured()) {
    try {
      result.host = new URL(base).host;
    } catch {
      // ignore — host is optional
    }
  }

  return result;
}
