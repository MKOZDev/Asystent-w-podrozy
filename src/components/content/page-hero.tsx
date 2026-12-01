import Image from "next/image";
import { Breadcrumbs } from "@/components/content/breadcrumbs";
import { PageLinkAnchor } from "@/components/content/page-link";
import { ArrowRightIcon, DownloadIcon } from "@/components/site/icons";
import { Button } from "@/components/ui/button";
import type { PageCta, PageImage, PageLink } from "@/content/pages/types";

type PageHeroProps = {
  breadcrumbs: readonly PageLink[];
  h1: string;
  lead: string;
  cta: PageCta;
  secondaryCta: PageCta;
  image: PageImage | null;
};

function HeroFigure({ image }: { image: PageImage }) {
  return (
    <figure className="relative m-0 aspect-4/3 overflow-hidden rounded-feature bg-teal-700 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.06)_0_1px,transparent_1px_14px)]">
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          sizes="(min-width: 1080px) 560px, 100vw"
          className="object-cover"
        />
      ) : (
        <figcaption className="absolute right-4.5 bottom-4 left-4.5 font-mono text-tag/[1.5] tracking-[0.05em] text-white uppercase">
          Zdjęcie · {image.alt}
        </figcaption>
      )}
    </figure>
  );
}

function PageHero({ breadcrumbs, h1, lead, cta, secondaryCta, image }: PageHeroProps) {
  return (
    <section className="bg-cream-50">
      <div className="mx-auto grid max-w-page grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-[clamp(32px,5vw,64px)] px-gutter pt-[clamp(32px,5vw,64px)] pb-[clamp(48px,6vw,80px)]">
        <div className="grid content-start gap-5.5">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="m-0 font-serif text-h1 font-medium text-balance text-navy-900">{h1}</h1>
          <p className="m-0 max-w-[620px] text-lead text-pretty text-ink-800">{lead}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="cta" size="lg" className="px-7">
              <PageLinkAnchor link={cta}>
                {cta.download ? <DownloadIcon size={18} /> : null}
                {cta.label}
                {cta.download ? null : <ArrowRightIcon />}
              </PageLinkAnchor>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-6.5">
              <PageLinkAnchor link={secondaryCta}>
                {secondaryCta.download ? <DownloadIcon size={18} /> : null}
                {secondaryCta.label}
              </PageLinkAnchor>
            </Button>
          </div>
        </div>
        {image ? <HeroFigure image={image} /> : null}
      </div>
    </section>
  );
}

export { PageHero };
