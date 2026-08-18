import type { Metadata } from "next";
import { groupPages } from "@/app/content-data";
import { ContentPage } from "@/components/ContentPage";

const data = groupPages.about;

export const metadata: Metadata = {
  title: "About JZ Group | Four Coordinated Companies",
  description: data.introduction,
  openGraph: {
    images: [{ url: "/media/website-photos/jz-group-field-operations.webp", alt: "A JZ Group team member in branded safety gear on an active jobsite" }],
  },
  twitter: {
    images: ["/media/website-photos/jz-group-field-operations.webp"],
  },
};

export default function AboutPage() {
  return <ContentPage data={data} />;
}
