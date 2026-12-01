import { SectionHeading } from "@/components/shared/section-heading";
import { OrderForm } from "@/features/order/order-form";

function OrderSection() {
  return (
    <section id="zamow" aria-labelledby="zamow-title" className="scroll-mt-header bg-sand-100">
      <div className="mx-auto max-w-page px-[clamp(12px,4vw,40px)] py-[clamp(56px,8vw,112px)]">
        <div className="mx-auto mb-[clamp(28px,4vw,44px)] grid max-w-[680px] justify-items-center gap-3.5 px-2 text-center">
          <SectionHeading
            id="zamow-title"
            eyebrow="Zamówienie"
            title="Zamów plan podróży"
            className="justify-items-center"
          />
          <p className="m-0 text-body-lg/[1.55] text-pretty text-ink-700">
            Trzy kroki, ok. 5 minut. Płacisz od razu, a gotowy plan PDF wysyłam w ciągu 24 godzin od
            płatności i kompletnego formularza.
          </p>
        </div>
        <div
          id="formularz"
          className="mx-auto max-w-form scroll-mt-[calc(var(--spacing-header)+12px)]"
        >
          <OrderForm />
        </div>
      </div>
    </section>
  );
}

export { OrderSection };
