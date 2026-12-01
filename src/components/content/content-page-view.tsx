import type { ReactNode } from "react";
import { ContentSection, type Tone } from "@/components/content/content-section";
import { PageHero } from "@/components/content/page-hero";
import { EndCta, PageFaq, RelatedLinks } from "@/components/content/page-sections";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbTrail,
  defaultEndCta,
  defaultSecondaryCta,
  relatedWithEssentials,
} from "@/content/pages";
import type { ContentPage } from "@/content/pages/types";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, type JsonLdNode } from "@/lib/seo/json-ld";

type ContentPageViewProps = {
  page: ContentPage;
  faqHeading?: string;
  withEssentialLinks?: boolean;
  withService?: boolean;
  afterFirstBlock?: ReactNode;
};

function ContentPageView({
  page,
  faqHeading = "Najczęstsze pytania",
  withEssentialLinks = false,
  withService = false,
  afterFirstBlock,
}: ContentPageViewProps) {
  const trail = breadcrumbTrail(page);
  const related = withEssentialLinks ? relatedWithEssentials(page) : page.related;
  const end = page.endCta ?? defaultEndCta;
  const jsonLd: (JsonLdNode | null)[] = [
    breadcrumbJsonLd(trail),
    page.faq.length ? faqJsonLd(page.faq) : null,
    withService
      ? serviceJsonLd({ name: page.h1, description: page.description, path: page.path })
      : null,
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        breadcrumbs={trail}
        h1={page.h1}
        lead={page.lead}
        cta={page.cta}
        secondaryCta={page.secondaryCta ?? defaultSecondaryCta}
        image={page.image}
      />
      {page.blocks.map((block, index) => {
        const tone: Tone = index % 2 ? "cream" : "white";
        return (
          <ContentSection key={block.heading} block={block} tone={tone} id={`sekcja-${index + 1}`}>
            {index === 0 ? afterFirstBlock : null}
          </ContentSection>
        );
      })}
      {page.faq.length ? <PageFaq heading={faqHeading} items={page.faq} /> : null}
      {related.length ? <RelatedLinks links={related} /> : null}
      <EndCta heading={end.heading} text={end.text} cta={page.cta} />
    </>
  );
}

export { ContentPageView };
