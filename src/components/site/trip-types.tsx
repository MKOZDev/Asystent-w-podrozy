import { textLinkClass } from "@/components/site/text-link";
import Image from "next/image";
import Link from "next/link";
import { SendIcon } from "@/components/site/icons";
import { MoreLink } from "@/components/site/more-link";
import { ScopeLink } from "@/components/site/scope-link";
import { SectionIntro } from "@/components/site/section-intro";
import { buttonVariants } from "@/components/ui/button";
import { tripTypeTiles } from "@/content/home";
import { orderHref } from "@/features/pricing/catalog";
import { cn } from "@/lib/utils";

function TripTypes() {
  return (
    <section id="rodzaje" aria-labelledby="rodzaje-title" className="scroll-mt-header">
      <div className="mx-auto max-w-page px-gutter py-section">
        <SectionIntro
          id="rodzaje-title"
          eyebrow="Rodzaje wyjazdów"
          title="Plan podróży na zamówienie – dla par, rodzin, solo i firm"
          headingClassName="max-w-[620px]"
          className="mb-[clamp(32px,4vw,48px)]"
          aside={
            <>
              Kliknij kafelek – zaznaczę ten rodzaj wyjazdu w formularzu. Więcej o każdym:{" "}
              <Link href="/rodzaje" className={textLinkClass}>
                rodzaje wyjazdów
              </Link>
              .
            </>
          }
        />

        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(46%,250px),1fr))] gap-[clamp(10px,1.6vw,20px)]">
          {tripTypeTiles.map((tile) => (
            <li key={tile.slug}>
              <Link
                href={orderHref({ rodzaj: tile.slug })}
                className="group relative block aspect-3/4 overflow-hidden rounded-card bg-navy-700 no-underline shadow-tile"
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(min-width: 1240px) 290px, (min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1.1s] ease-reveal group-hover:scale-108"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-950/82 to-navy-950/5 to-55%"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 grid gap-2 p-4.5">
                  <span className="font-serif text-tile-title font-medium text-white">
                    {tile.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs leading-none font-semibold text-sand-200">
                    Zaplanuj{" "}
                    <span aria-hidden="true" className="text-ui">
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(24px,3vw,36px)] flex flex-wrap items-center justify-between gap-4 rounded-card-sm border border-line-400 bg-white px-6 py-5">
          <div className="flex flex-[1_1_300px] items-center gap-3.5">
            <span
              aria-hidden="true"
              className="grid size-11.5 flex-none place-items-center rounded-full bg-sand-200 text-navy-900"
            >
              <SendIcon size={22} strokeWidth={1.9} />
            </span>
            <span className="text-body-lg/[1.4] font-medium text-ink-900">
              Nie potrzebujesz planu na każdą godzinę?{" "}
              <strong className="text-navy-900">
                Wybierz samą organizację lotu i noclegu – od 149 zł
              </strong>
            </span>
          </div>
          <ScopeLink
            scope="flight"
            className={cn(buttonVariants({ variant: "outline" }), "leading-none whitespace-nowrap")}
          >
            Zobacz wariant
          </ScopeLink>
        </div>
        <div className="mt-5 flex justify-center">
          <MoreLink href="/kierunki" context="o kierunkach, które planuję" />
        </div>
      </div>
    </section>
  );
}

export { TripTypes };
