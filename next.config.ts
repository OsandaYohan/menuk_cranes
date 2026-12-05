import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  /** Old WordPress URLs, so Google rankings and shared links keep working. */
  async redirects() {
    const r = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      r("/home-menuk-cranes", "/"),
      r("/available-cranes", "/cranes"),
      r("/contact-us", "/contact"),
      r("/about-us", "/about"),
      r("/kato", "/cranes/kato"),
      r("/tadano", "/cranes/tadano"),
      r("/kobelco", "/cranes/kobelco"),
      r("/kato-kr-22h", "/cranes?q=KR-22H"),
      r("/kobelco-rk-70", "/cranes?q=RK-70"),
      r("/tadano-tr-80", "/cranes?q=TR-80"),
      r("/rent-or-buy", "/cranes"),
    ];
  },
};

export default nextConfig;
