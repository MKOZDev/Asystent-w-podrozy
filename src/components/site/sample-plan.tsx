import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { ExternalLink } from "@/components/site/external-link";
import { DownloadIcon } from "@/components/site/icons";
import { MoreLink } from "@/components/site/more-link";
import { Button } from "@/components/ui/button";
import { samplePlanFeatures, samplePlanFiles } from "@/content/home";

const SAMPLE_PLAN_IMAGE = {
  src: "/img/przyklad-plan-pelny.png",
  width: 860,
  height: 11465,
};

function SamplePlan() {
  return (
    <section
      id="przykladowy-plan"
      aria-labelledby="przyklad-title"
      className="scroll-mt-header overflow-hidden bg-white"
    >
      <div className="mx-auto grid max-w-page grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-[clamp(40px,6vw,80px)] px-gutter py-section">
        <div className="grid content-start gap-5">
          <SectionHeading
            id="przyklad-title"
            eyebrow="Przykładowy plan"
            title="Jak wygląda plan podróży – przykładowy PDF"
            className="gap-5"
          />
          <p className="m-0 max-w-[480px] text-body-lg/[1.6] text-ink-700">
            Czytelny PDF, który otworzysz w telefonie także offline. Każda propozycja ma link do
            rezerwacji, a kosztorys pokazuje, ile wydasz na cały wyjazd.
          </p>
          <ul className="mt-1 mb-2 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
            {samplePlanFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2.5 text-body/[1.3] font-medium text-ink-900"
              >
                <span aria-hidden="true" className="size-2 flex-none rounded-full bg-coral-600" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="md" className="min-h-13.5 leading-none">
              <a href={samplePlanFiles.full} download>
                <DownloadIcon />
                Pobierz przykładowy plan (PDF)
              </a>
            </Button>
            <Button asChild variant="outline" size="md" className="min-h-13.5 leading-none">
              <ExternalLink href={samplePlanFiles.short}>
                Zobacz przykład: lot + nocleg
              </ExternalLink>
            </Button>
          </div>
          <MoreLink href="/przykladowy-plan" context="o przykładowym planie podróży" />
        </div>

        <figure className="m-0 grid justify-items-center gap-3.5">
          <div className="relative rounded-band bg-navy-950 p-3 shadow-device">
            <div
              tabIndex={0}
              role="region"
              aria-label="Podgląd przykładowego planu PDF – przewiń, aby zobaczyć kolejne strony"
              className="relative aspect-[1/1.3] w-[clamp(260px,calc(100vw-80px),470px)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-card-sm bg-paper-bg"
            >
              <Image
                src={SAMPLE_PLAN_IMAGE.src}
                width={SAMPLE_PLAN_IMAGE.width}
                height={SAMPLE_PLAN_IMAGE.height}
                alt="Przykładowy pełny plan podróży: Portugalia – Lizbona i Algarve, 10 stron z harmonogramem dnia, mapą, noclegami, lotami i kosztorysem"
                sizes="470px"
                className="block h-auto w-full"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute top-1/2 right-1 -mt-4.5 h-9 w-1 rounded-bar bg-navy-500"
            />
          </div>
          <figcaption className="text-xs/[1.3] font-medium text-ink-500">
            Przewiń dokument w podglądzie · 10 stron
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export { SamplePlan };
