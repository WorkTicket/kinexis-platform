import type { NextConfig } from "next";
import { NOINDEX_HEADER_SOURCES, NOINDEX_ROBOTS_HEADER } from "./src/lib/seo-metadata";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return NOINDEX_HEADER_SOURCES.map((source) => ({
      source,
      headers: [NOINDEX_ROBOTS_HEADER],
    }));
  },
};

export default nextConfig;
