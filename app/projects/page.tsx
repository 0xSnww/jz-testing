import type { Metadata } from "next";
import { groupPages } from "@/app/content-data";
import { ContentPage } from "@/components/ContentPage";

const data = groupPages.projects;

export const metadata: Metadata = {
  title: "Projects & Markets | JZ Group",
  description: data.introduction,
  openGraph: {
    images: [{ url: "/media/website-photos/construction-framed-interior.webp", alt: "Interior framing inside a JZ Construction project" }],
  },
  twitter: {
    images: ["/media/website-photos/construction-framed-interior.webp"],
  },
};

export default function ProjectsPage() {
  return <ContentPage data={data} />;
}
