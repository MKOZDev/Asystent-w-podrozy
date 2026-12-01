import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { reviews } from "@/content/home";

function Stars({ className }: { className: string }) {
  return (
    <span role="img" aria-label="Ocena: 5 na 5" className={className}>
      <span aria-hidden="true">★★★★★</span>
    </span>
  );
}

function ReviewCards() {
  return (
    <section id="opinie" aria-labelledby="opinie-title" className="scroll-mt-header">
      <div className="mx-auto max-w-page px-gutter py-section">
        <div className="mb-[clamp(32px,4vw,48px)] flex flex-wrap items-end justify-between gap-5">
          <SectionHeading id="opinie-title" eyebrow="Opinie" title="Opinie klientów z Google" />
          <div className="flex items-center gap-3 rounded-full border border-line-400 bg-white py-2.5 pr-4 pl-2.5">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full bg-sand-100 text-body-lg leading-none font-bold text-navy-900"
            >
              G
            </span>
            <div className="grid gap-0.75">
              <span className="text-sm leading-none font-semibold text-ink-900">Opinie Google</span>
              <Stars className="text-sm leading-none tracking-[2px] text-star-500" />
            </div>
          </div>
        </div>

        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
          {reviews.map((review, index) => (
            <li key={index} className="flex">
              <figure className="m-0 flex flex-1 flex-col overflow-hidden rounded-card bg-white shadow-card">
                <div className="relative aspect-video overflow-hidden bg-navy-700">
                  <Image
                    src={review.src}
                    alt={review.alt}
                    fill
                    sizes="(min-width: 1240px) 387px, (min-width: 700px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3.5 p-6">
                  <Stars className="text-body-lg leading-none tracking-[3px] text-star-500" />
                  <blockquote className="m-0 flex-1 font-serif text-quote text-pretty text-ink-900">
                    „{review.quote}”
                  </blockquote>
                  <figcaption className="grid gap-0.75 text-ui/[1.2] font-semibold text-navy-900">
                    {review.author}
                    <span className="text-sm/[1.2] font-normal text-ink-500">{review.trip}</span>
                  </figcaption>
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export { ReviewCards };
