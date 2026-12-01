import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, CardIcon, ClockIcon, PeopleIcon } from "@/components/site/icons";
import { ScopeLink } from "@/components/site/scope-link";
import { Slideshow } from "@/components/site/slideshow";
import { heroSlides, trustItems } from "@/content/home";
import { orderHref } from "@/features/pricing/catalog";

const trustIcons: Record<(typeof trustItems)[number]["icon"], ReactNode> = {
  clock: <ClockIcon />,
  card: <CardIcon />,
  people: <PeopleIcon />,
};

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-navy-900 text-white">
      <div className="relative flex min-h-[min(calc(100svh-190px),760px)] flex-col justify-end overflow-hidden bg-navy-900">
        <Slideshow
          slides={heroSlides}
          variant="hero"
          label="Pokaz zdjęć w nagłówku strony"
          preloadFirst
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-1 bg-linear-180 from-navy-900/74 via-navy-900/80 via-45% to-navy-900/90 nav:bg-linear-90 nav:from-navy-900/85 nav:via-navy-900/75 nav:via-60% nav:to-navy-900/35"
        />
        <div className="relative z-2 mx-auto w-full max-w-page px-gutter pt-[clamp(110px,16vh,180px)] pb-[clamp(40px,6vw,72px)]">
          <div className="flex max-w-[740px] flex-col items-start gap-6.5">
            <h1
              id="hero-title"
              className="m-0 font-serif text-display font-medium text-balance text-white"
            >
              Indywidualny plan podróży – <em>Ty tylko się pakujesz</em>
            </h1>
            <p className="m-0 max-w-[580px] font-sans text-lead text-pretty text-white">
              Indywidualny plan podróży przygotowuję w ciągu 24 godzin od płatności: loty, noclegi,
              atrakcje i kosztorys w jednym PDF z klikalnymi linkami. Rezerwujesz sam, bez marży
              pośrednika. Od 149 zł za cały wyjazd do 4 osób.
            </p>
            <div className="flex w-full flex-wrap gap-3">
              <Button
                asChild
                variant="cta"
                size="xl"
                className="max-w-[290px] flex-auto leading-none"
              >
                <Link href={orderHref()}>
                  Zamów plan podróży
                  <ArrowRightIcon />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline-light"
                size="xl"
                className="flex-initial px-7 leading-none"
              >
                <Link href="#cennik">Zobacz cennik</Link>
              </Button>
            </div>
            <ScopeLink
              scope="flight"
              className="text-body-lg leading-normal text-white no-underline hover:text-coral-300"
            >
              Nie potrzebujesz planu na każdą godzinę?{" "}
              <span className="font-semibold underline underline-offset-4">
                Wybierz samą organizację lotu i noclegu – od 149 zł
              </span>
            </ScopeLink>
          </div>
        </div>
      </div>

      <div className="relative z-2 border-t border-navy-600 bg-navy-950">
        <ul className="mx-auto grid max-w-page grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-x-8 px-gutter py-1.5">
          {trustItems.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-3.5 py-5.5 pr-[clamp(0px,2vw,24px)]"
            >
              <span className="mt-px flex-none text-coral-300">{trustIcons[item.icon]}</span>
              <span className="grid gap-1.5">
                <strong className="text-body-lg/[1.25] font-semibold text-white">
                  {item.title}
                </strong>
                <span className="text-ui text-mist-200">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export { Hero };
