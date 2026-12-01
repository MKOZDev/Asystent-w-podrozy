import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/content/content-page-view";
import { getHubPage, getSectionPage, getSectionPages, type SectionId } from "@/content/pages";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function sectionStaticParams(section: SectionId) {
  return getSectionPages(section).map((page) => ({ slug: page.slug }));
}

export function hubMetadata(section: SectionId): Metadata {
  const page = getHubPage(section);
  return buildPageMetadata({ title: page.title, description: page.description, path: page.path });
}

export function sectionMetadata(section: SectionId, slug: string): Metadata {
  const page = getSectionPage(section, slug);
  if (!page) return {};
  return buildPageMetadata({ title: page.title, description: page.description, path: page.path });
}

export function HubPage({ section }: { section: SectionId }) {
  return <ContentPageView page={getHubPage(section)} withService={section === "pakiety"} />;
}

export function SectionChildPage({ section, slug }: { section: SectionId; slug: string }) {
  const page = getSectionPage(section, slug);
  if (!page) notFound();
  return <ContentPageView page={page} withEssentialLinks withService={section === "pakiety"} />;
}
