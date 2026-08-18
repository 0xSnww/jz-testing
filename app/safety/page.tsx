import type { Metadata } from "next";
import { groupPages } from "@/app/content-data";
import { ContentPage } from "@/components/ContentPage";

const data = groupPages.safety;

export const metadata: Metadata = {
  title: "Safety & Active Facilities | JZ Group",
  description: data.introduction,
  openGraph: {
    images: [{ url: "/media/website-photos/active-facility-containment.webp", alt: "Temporary containment protecting an occupied work environment" }],
  },
  twitter: {
    images: ["/media/website-photos/active-facility-containment.webp"],
  },
};

export default function SafetyPage() {
  return <ContentPage data={data} />;
}
