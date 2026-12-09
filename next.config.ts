import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,

  // Cache and rendering
  cacheComponents: true,
  partialPrefetching: true,
  cacheMaxMemorySize: 16 * 1024 * 1024,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 7,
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
