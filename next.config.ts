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
      // Old WordPress site pages (from its sitemap, checked 2026-12-03)
      { source: "/homepage-3/", destination: "/", permanent: true },
      { source: "/privacy-policy/", destination: "/privacy/", permanent: true },
      { source: "/appointment/", destination: "/contacts/", permanent: true },
      { source: "/members/", destination: "/mobile-app/", permanent: true },
      { source: "/speedy-car-wash-promotion/", destination: "/promotion/", permanent: true },
      { source: "/speedy-car-wash-app-launching-soon/:path*", destination: "/mobile-app/", permanent: true },
      { source: "/services/hand-wash/", destination: "/services/", permanent: true },
      { source: "/services/full-service-carwash/", destination: "/services/", permanent: true },
      { source: "/services/complete-detail-services/", destination: "/services/", permanent: true },
      { source: "/services/step-two-operating-hours/", destination: "/outlets/", permanent: true },
      { source: "/services/step-three-brilliat-wash/", destination: "/services/", permanent: true },
      { source: "/services/step-four-eco-washing/", destination: "/services/", permanent: true },
      { source: "/services/step-five-free-wi-fi-tv-cafe/", destination: "/services/", permanent: true },
      { source: "/services/step-six-clear-car/", destination: "/services/", permanent: true },
      // Old test address: send visitors to the live domain, keeping the path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "speedy-car-wash-sigma.vercel.app" }],
        destination: "https://speedycarwash.com.my/:path*",
        permanent: true,
      },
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
