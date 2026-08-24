import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getSiteUrl } from "@/app/site-url";
import { ScrollReveals } from "@/components/ScrollReveals";
import "./globals.css";

/* One contemporary grotesk carries the entire system. Hierarchy comes from
   size, space, and rules — never from weight — so the variable axis is used
   almost entirely between 300 and 500. */
const inter = localFont({
  src: [{ path: "./fonts/Inter-latin.woff2", weight: "200 700", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

/* Reserved for a single handwritten word in the homepage hero. It is an
   accent, not a heading face. */
const allura = localFont({
  src: [{ path: "./fonts/Allura-latin.woff2", weight: "400", style: "normal" }],
  variable: "--font-allura",
  display: "swap",
  fallback: ["cursive"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "JZ Group | General Contracting & Coordinated Building Services",
  description:
    "JZ Group coordinates general contracting, specialty demolition, commercial construction, waste management, and development across South Florida.",
  openGraph: {
    title: "JZ Group | Built Around What Cannot Stop",
    description:
      "General contracting, specialty demolition, construction, waste management, and development coordinated under one group.",
    images: [{ url: "/media/og-image.jpg", width: 1200, height: 630, alt: "JZ Group field operations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JZ Group | Built Around What Cannot Stop",
    description: "General contracting, specialty demolition, construction, waste management, and development.",
    images: ["/media/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
};

export default function RootLayout({
  children,
  overlay,
}: Readonly<{ children: React.ReactNode; overlay: React.ReactNode }>) {
  const isVercelDeployment = process.env.VERCEL === "1";

  return (
    <html lang="en" className={`${inter.variable} ${allura.variable}`}>
      <head>
        <Script id="homepage-scroll-entry" strategy="beforeInteractive">
          {`if (location.pathname === "/" && !location.hash) {
          history.scrollRestoration = "manual";
          scrollTo(0, 0);
          function resetHomepageEntry() {
            scrollTo(0, 0);
          }
          addEventListener("pageshow", function finishHomepageEntry() {
            resetHomepageEntry();
            setTimeout(function restoreHomepageHistory() {
              history.scrollRestoration = "auto";
            }, 0);
          }, { once: true });
        }`}
        </Script>
      </head>
      <body>
        <a className="skip-link" href="#top">Skip to content</a>
        {children}
        {overlay}
        <ScrollReveals />
        {isVercelDeployment ? <Analytics /> : null}
        {isVercelDeployment ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
