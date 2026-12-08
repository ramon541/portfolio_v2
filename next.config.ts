import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  /**
   * Raster media: paths locais em `/public` usam o optimizer.
   * HTTPS remoto (quando houver mídia aprovada) segue `unoptimized` em
   * `project-media` até hosts específicos entrarem em `remotePatterns`.
   */
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
