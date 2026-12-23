import type { NextConfig } from "next";

// GitHub Pages demo build: static export under /<repo>. Normal dev/prod builds are unaffected.
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/purplepeople-site" : "";

const nextConfig: NextConfig = {
  ...(isPages ? { output: "export" as const, trailingSlash: true } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Not supported together with `output: "export"`.
  cacheComponents: !isPages,
  partialPrefetching: !isPages,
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
