import type { Metadata } from "next";
import { groupPages } from "@/app/content-data";
import { ContentPage } from "@/components/ContentPage";

const data = groupPages.contact;

export const metadata: Metadata = {
  title: "Contact Estimating | JZ Group",
  description: data.introduction,
};

type ContactPageProps = {
  searchParams: Promise<{ division?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { division } = await searchParams;
  return <ContentPage data={data} defaultDivision={division} />;
}
