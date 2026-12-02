import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  images: {
    qualities: [75, 90],
    // Local placeholder.svg only; all real photos are local files in /public/images.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      { source: "/homepage-1/", destination: "/", permanent: true },
      { source: "/homepage-2/", destination: "/", permanent: true },
      { source: "/services_group/steps/", destination: "/services/", permanent: true },
      { source: "/services/756/", destination: "/outlets/putatan/", permanent: true },
      { source: "/privacy-policy-2/", destination: "/privacy/", permanent: true },
      { source: "/feed/", destination: "/blog/", permanent: true },
    ];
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
