import type { NextConfig } from "next";

/**
 * Fully static site for Cloudflare Pages (free tier).
 * `npm run build` writes the site to `out/`. Crane data is read from Sanity at build time;
 * a Sanity webhook calls a Cloudflare Pages deploy hook to rebuild when staff publish.
 * Old-URL redirects live in public/_redirects; the enquiry form API is functions/api/enquiry.ts.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/sanity/imageLoader.ts",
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
