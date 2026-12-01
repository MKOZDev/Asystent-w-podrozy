import type { Metadata } from "next";
import {
  SectionChildPage,
  sectionMetadata,
  sectionStaticParams,
} from "@/features/content/section-route";

export const instant = false;

export function generateStaticParams() {
  return sectionStaticParams("rodzaje");
}

export async function generateMetadata({
  params,
}: PageProps<"/rodzaje/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return sectionMetadata("rodzaje", slug);
}

export default async function Page({ params }: PageProps<"/rodzaje/[slug]">) {
  const { slug } = await params;
  return <SectionChildPage section="rodzaje" slug={slug} />;
}
