import type { NextConfig } from "next";

const divisionPattern = ":division(demolition|construction|waste-management|development)";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Keep the shared 127.0.0.1 preview URL fully hydrated in development.
  // Without this, Next blocks its own chunks/HMR and DivisionSequence stays
  // in the server-rendered static fallback instead of running the fan-out.
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Consolidated General Contractor site. Legacy URLs cleanly route to section anchors.
      { source: "/values", destination: "/about", permanent: true },
      { source: "/templates", destination: "/", permanent: true },
      { source: "/templates/:slug", destination: "/:slug", permanent: true },
      { source: "/walkthrough", destination: "/", permanent: true },
      { source: `/${divisionPattern}/about`, destination: "/:division#about", permanent: true },
      { source: `/${divisionPattern}/team`, destination: "/:division#about", permanent: true },
      { source: `/${divisionPattern}/services/:service`, destination: "/:division#capabilities", permanent: true },
      { source: `/${divisionPattern}/contact`, destination: "/contact?division=:division", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/waste-management/projects", destination: "/waste-management", permanent: true },
      { source: `/${divisionPattern}/projects`, destination: "/:division#record", permanent: true },
      { source: `/${divisionPattern}/projects/:sector`, destination: "/:division#:sector", permanent: true },
    ];
  },
};

export default nextConfig;
