import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Review } from "@/content/reviews";

const dateFormat = new Intl.DateTimeFormat("pl-PL", {
  month: "long",
  year: "numeric",
  timeZone: "Europe/Warsaw",
});

function formatReviewDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date);
}

function ReviewCards({ reviews }: { reviews: readonly Review[] }) {
  if (reviews.length === 0) return null;

  return (
    <section id="opinie" aria-labelledby="opinie-title" className="scroll-mt-header">
      <div className="mx-auto max-w-page px-gutter py-section">
        <div className="mb-[clamp(32px,4vw,48px)]">
          <SectionHeading id="opinie-title" eyebrow="Opinie" title="Opinie klientów" />
        </div>

        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
          {reviews.map((review) => (
            <li
              key={`${review.firstName}-${review.lastNameInitial}-${review.date}`}
              className="flex"
            >
              <figure className="m-0 flex flex-1 flex-col overflow-hidden rounded-card bg-white shadow-card">
                {review.image ? (
                  <div className="relative aspect-video overflow-hidden bg-navy-700">
                    <Image
                      src={review.image.src}
                      alt={review.image.alt}
                      fill
                      sizes="(min-width: 1240px) 387px, (min-width: 700px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col gap-3.5 p-6">
                  <blockquote className="m-0 flex-1 font-serif text-quote text-pretty text-ink-900">
                    „{review.text}”
                  </blockquote>
                  <figcaption className="grid gap-0.75 text-ui/[1.2] font-semibold text-navy-900">
                    {review.firstName} {review.lastNameInitial}.
                    <span className="text-sm/[1.2] font-normal text-ink-500">
                      {review.destination} · {formatReviewDate(review.date)} · źródło:{" "}
                      {review.source}
                    </span>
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
