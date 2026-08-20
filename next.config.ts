import type { NextConfig } from "next";

const divisionPattern = ":division(demolition|construction|waste-management|development)";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Consolidated pages (2026 site simplification). Old URLs stay reachable.
      { source: "/values", destination: "/about", permanent: true },
      { source: "/templates", destination: "/", permanent: true },
      { source: "/templates/:slug", destination: "/:slug", permanent: true },
      { source: "/walkthrough", destination: "/", permanent: true },
      { source: `/${divisionPattern}/about`, destination: "/:division#about", permanent: true },
      { source: `/${divisionPattern}/team`, destination: "/:division#about", permanent: true },
      { source: `/${divisionPattern}/services/:service`, destination: "/:division#capabilities", permanent: true },
      { source: `/${divisionPattern}/contact`, destination: "/contact?division=:division", permanent: true },
      { source: "/waste-management/projects", destination: "/waste-management", permanent: true },
      { source: `/${divisionPattern}/projects/:sector`, destination: "/:division/projects#:sector", permanent: true },
    ];
  },
};

export default nextConfig;
