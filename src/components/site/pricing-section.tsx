import { textLinkClass } from "@/components/site/text-link";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { MoreLink } from "@/components/site/more-link";
import { PricingScope } from "@/components/site/pricing-scope";
import { VoucherPromo } from "@/components/site/voucher-promo";
import { Button } from "@/components/ui/button";
import { orderHref, otherPackages } from "@/features/pricing/catalog";
import { formatPrice } from "@/lib/money";

function PricingSection() {
  return (
    <section id="cennik" aria-labelledby="cennik-title" className="scroll-mt-header bg-white">
      <div className="mx-auto max-w-page px-gutter py-section">
        <div className="mx-auto mb-[clamp(36px,5vw,56px)] grid max-w-[680px] justify-items-center gap-3.5 text-center">
          <SectionHeading
            id="cennik-title"
            eyebrow="Cennik"
            title="Ile kosztuje zaplanowanie podróży"
            className="justify-items-center"
          />
          <p className="m-0 text-body-lg/[1.55] text-ink-600">
            Płacisz raz, za cały wyjazd do 4 osób. Plan na tydzień w pełnym zakresie to 649 zł,
            czyli ok. 81 zł za dzień planowania.{" "}
            <Link href="/cennik" className={textLinkClass}>
              Pełny cennik w tabeli
            </Link>
          </p>
        </div>

        <PricingScope />

        <ul className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-4">
          {otherPackages.map((pkg) => (
            <li
              key={pkg.id}
              className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4 rounded-card-sm border border-line-400 bg-cream-50 px-6 py-5.5"
            >
              <div className="grid flex-[1_1_220px] gap-1.5">
                <h3 className="m-0 font-serif text-title-sm font-medium text-navy-900">
                  {pkg.name}
                </h3>
                <span className="text-sm/[1.45] text-ink-600">{pkg.description}</span>
              </div>
              <div className="flex items-center gap-3.5">
                <span className="font-serif text-price-sm font-medium whitespace-nowrap text-navy-900">
                  {formatPrice(pkg.price, { from: pkg.from })}
                </span>
                <Button asChild variant="outline" className="px-4.5 leading-none whitespace-nowrap">
                  <Link href={orderHref({ pakiet: pkg.id })}>
                    {pkg.cta}
                    {pkg.cta === "Wybieram" ? (
                      <>
                        {" "}
                        <span className="sr-only">– {pkg.name}</span>
                      </>
                    ) : null}
                  </Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 mb-2 text-center text-ui/[1.4] font-medium text-ink-700">
          Cena za cały wyjazd do 4 osób · Sprzedawca zwolniony z VAT
        </p>
        <div className="mb-[clamp(36px,5vw,56px)] flex justify-center">
          <MoreLink href="/pakiety" context="o pakietach planów podróży" />
        </div>

        <VoucherPromo />
      </div>
    </section>
  );
}

export { PricingSection };
