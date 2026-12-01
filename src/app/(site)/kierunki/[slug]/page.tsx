import type { Metadata } from "next";
import {
  SectionChildPage,
  sectionMetadata,
  sectionStaticParams,
} from "@/features/content/section-route";

export const instant = false;

export function generateStaticParams() {
  return sectionStaticParams("kierunki");
}

export async function generateMetadata({
  params,
}: PageProps<"/kierunki/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return sectionMetadata("kierunki", slug);
}

export default async function Page({ params }: PageProps<"/kierunki/[slug]">) {
  const { slug } = await params;
  return <SectionChildPage section="kierunki" slug={slug} />;
}
