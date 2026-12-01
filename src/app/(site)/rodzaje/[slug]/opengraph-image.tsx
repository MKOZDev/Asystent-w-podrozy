import { getSectionPage } from "@/content/pages";
import { sectionStaticParams } from "@/features/content/section-route";
import { ogContentType, ogKicker, ogSize, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Asystent w Podróży – indywidualny plan podróży";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return sectionStaticParams("rodzaje");
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getSectionPage("rodzaje", slug);
  return renderOgImage({ heading: page?.h1 ?? "Asystent w Podróży", kicker: ogKicker });
}
