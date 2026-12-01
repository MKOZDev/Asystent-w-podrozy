import type { Metadata } from "next";
import {
  SectionChildPage,
  sectionMetadata,
  sectionStaticParams,
} from "@/features/content/section-route";

export const instant = false;

export function generateStaticParams() {
  return sectionStaticParams("pakiety");
}

export async function generateMetadata({
  params,
}: PageProps<"/pakiety/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return sectionMetadata("pakiety", slug);
}

export default async function Page({ params }: PageProps<"/pakiety/[slug]">) {
  const { slug } = await params;
  return <SectionChildPage section="pakiety" slug={slug} />;
}
