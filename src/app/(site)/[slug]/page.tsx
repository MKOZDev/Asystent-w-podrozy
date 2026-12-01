import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/content/content-page-view";
import { LegalPageView } from "@/components/content/legal-page-view";
import { PricingScope } from "@/components/site/pricing-scope";
import { getLegalPage, getTopLevelPage, topLevelSlugs } from "@/content/pages";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const instant = false;

const serviceSlugs = new Set(["cennik", "podroz-poslubna", "vouchery", "wyjazd-firmowy"]);

export function generateStaticParams() {
  return topLevelSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getTopLevelPage(slug) ?? getLegalPage(slug);
  if (!page) return {};
  return buildPageMetadata({ title: page.title, description: page.description, path: page.path });
}

export default async function TopLevelPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;

  const legal = getLegalPage(slug);
  if (legal) return <LegalPageView page={legal} />;

  const page = getTopLevelPage(slug);
  if (!page) notFound();

  return (
    <ContentPageView
      page={page}
      faqHeading={slug === "faq" ? "Wszystkie pytania i odpowiedzi" : undefined}
      withService={serviceSlugs.has(slug)}
      afterFirstBlock={
        slug === "cennik" ? (
          <div className="mt-6">
            <PricingScope />
          </div>
        ) : null
      }
    />
  );
}
