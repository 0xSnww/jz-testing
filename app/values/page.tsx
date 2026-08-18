import type { Metadata } from "next";
import { groupPages } from "@/app/content-data";
import { ContentPage } from "@/components/ContentPage";

const data = groupPages.values;

export const metadata: Metadata = {
  title: "JZ Group Values | One Operating Standard",
  description: data.introduction,
  openGraph: {
    images: [{ url: "/media/website-photos/jz-group-field-operations.webp", alt: "A JZ Group team member in branded safety gear on an active jobsite" }],
  },
  twitter: {
    images: ["/media/website-photos/jz-group-field-operations.webp"],
  },
};

export default function ValuesPage() {
  return <ContentPage data={data} />;
}
