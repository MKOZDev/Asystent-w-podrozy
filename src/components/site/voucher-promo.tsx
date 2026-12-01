import Link from "next/link";
import { Eyebrow } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { voucherFromPrice } from "@/features/pricing/catalog";
import { formatPrice } from "@/lib/money";

function VoucherPromo() {
  const price = formatPrice(voucherFromPrice);
  return (
    <div
      id="vouchery"
      className="grid scroll-mt-header grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-center gap-[clamp(24px,4vw,48px)] rounded-feature bg-sand-200 p-[clamp(24px,4vw,44px)]"
    >
      <div className="grid content-start gap-3.5">
        <Eyebrow>Pomysł na prezent</Eyebrow>
        <h3 className="m-0 font-serif text-h3-band font-medium text-navy-900">
          Voucher prezentowy
        </h3>
        <p className="m-0 max-w-[440px] text-body text-ink-700">
          Prezent dla podróżnika na ślub, urodziny albo rocznicę – na wybrany pakiet lub kwotę.
          Obdarowani sami wybiorą kierunek i termin.
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-4">
          <Button asChild size="md" className="leading-none">
            <Link href="/vouchery">Kup voucher</Link>
          </Button>
          <span className="text-body leading-none font-medium text-navy-900">
            od <strong className="font-serif text-price-sm font-medium">{price}</strong>
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative flex aspect-[1.6] w-[min(100%,380px)] -rotate-3 flex-col justify-between justify-self-center overflow-hidden rounded-card-sm bg-navy-900 p-6 text-sand-200 shadow-voucher"
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 380 238"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 opacity-35"
        >
          <path
            d="M-10 190 C80 120, 140 220, 230 140 S 350 60, 400 90"
            className="stroke-sand-400"
            strokeWidth="1.4"
            strokeDasharray="5 6"
          />
        </svg>
        <div className="relative flex items-center justify-between">
          <span className="font-serif text-step-title leading-none font-medium">
            Asystent w Podróży
          </span>
          <span className="text-tag font-bold tracking-[0.18em]">VOUCHER</span>
        </div>
        <div className="relative grid gap-1.5">
          <span className="text-xs leading-none font-medium text-mist-300">Plan podróży dla</span>
          <span className="font-serif text-voucher-name font-medium text-white italic">
            Ani i Tomka
          </span>
        </div>
        <div className="relative flex items-end justify-between">
          <span className="font-mono text-caption font-medium tracking-[0.1em]">AWP-XXXX-XXXX</span>
          <span className="font-serif text-voucher-price font-medium text-white">{price}</span>
        </div>
      </div>
    </div>
  );
}

export { VoucherPromo };
