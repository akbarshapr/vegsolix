import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to `out/`.
  output: "export",
  // Default image optimisation needs a server; images are pre-optimised to WebP instead.
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  // cacheComponents / partialPrefetching are omitted: they enable Partial
  // Prerendering, which Next.js rejects in export mode. Revisit if the site
  // moves off static export (PLAN.md §7 Phase 3).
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
