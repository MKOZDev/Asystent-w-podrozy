import Link from "next/link";
import { ArrowRightIcon, SendIcon } from "@/components/site/icons";
import { Slideshow } from "@/components/site/slideshow";
import { Button } from "@/components/ui/button";
import { ctaSlides } from "@/content/home";
import { orderHref } from "@/features/pricing/catalog";

function FinalCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative grid min-h-[clamp(480px,62vw,660px)] place-items-center overflow-hidden bg-navy-950"
    >
      <Slideshow slides={ctaSlides} variant="cta" label="Pokaz zdjęć w sekcji „Gdzie lecimy?”" />
      <div aria-hidden="true" className="absolute inset-0 z-1 bg-navy-900/72" />
      <div className="relative z-2 grid justify-items-center gap-5.5 px-5 py-20 text-center">
        <SendIcon size={64} strokeWidth={1.3} className="text-sand-400" />
        <h2 id="cta-title" className="m-0 font-serif text-display-xl font-medium text-white">
          Gdzie lecimy?
        </h2>
        <p className="m-0 max-w-[460px] text-lead-lg text-white">
          Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF dostaniesz w ciągu 24
          godzin.
        </p>
        <Button asChild variant="cta" size="xl" className="px-8 leading-none">
          <Link href={orderHref()}>
            Zamów plan
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export { FinalCta };
