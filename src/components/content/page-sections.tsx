import { LinkPills } from "@/components/content/link-pills";
import { PageLinkAnchor } from "@/components/content/page-link";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { textLinkClass } from "@/components/site/text-link";
import { ArrowRightIcon } from "@/components/site/icons";
import { Button } from "@/components/ui/button";
import type { FaqItem, PageCta, PageLink } from "@/content/pages/types";
import { siteConfig } from "@/lib/site";

function PageFaq({ heading, items }: { heading: string; items: readonly FaqItem[] }) {
  const email = siteConfig.contact.email;
  return (
    <section aria-labelledby="faq-title" className="border-t border-line-300 bg-white">
      <div className="mx-auto grid max-w-page grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-[clamp(32px,5vw,72px)] px-gutter py-[clamp(56px,7vw,96px)]">
        <div className="grid content-start gap-4">
          <h2 id="faq-title" className="m-0 font-serif text-h2 font-medium text-navy-900">
            {heading}
          </h2>
          <p className="m-0 max-w-[360px] text-body text-ink-600">
            Nie ma tu Twojego pytania? Napisz na{" "}
            <a href={`mailto:${email}`} className={textLinkClass}>
              {email}
            </a>{" "}
            – odpowiem.
          </p>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}

function RelatedLinks({ links }: { links: readonly PageLink[] }) {
  return (
    <section aria-labelledby="related-title" className="bg-cream-50">
      <div className="mx-auto grid max-w-page gap-5 px-gutter py-[clamp(48px,6vw,72px)]">
        <h2 id="related-title" className="m-0 font-serif text-h2-related font-medium text-navy-900">
          Zobacz też
        </h2>
        <LinkPills links={links} />
      </div>
    </section>
  );
}

function EndCta({ heading, text, cta }: { heading: string; text: string; cta: PageCta }) {
  return (
    <section aria-labelledby="end-cta-title" className="bg-navy-900 text-white">
      <div className="mx-auto grid max-w-page justify-items-center gap-5 px-gutter py-[clamp(56px,7vw,96px)] text-center">
        <h2
          id="end-cta-title"
          className="m-0 max-w-prose-wide font-serif text-h2-end font-medium text-balance text-white"
        >
          {heading}
        </h2>
        <p className="m-0 max-w-[560px] text-step-title/[1.6] font-normal text-white">{text}</p>
        <Button asChild variant="cta" size="lg" className="px-7">
          <PageLinkAnchor link={cta}>
            {cta.label}
            {cta.download ? null : <ArrowRightIcon />}
          </PageLinkAnchor>
        </Button>
      </div>
    </section>
  );
}

export { EndCta, PageFaq, RelatedLinks };
