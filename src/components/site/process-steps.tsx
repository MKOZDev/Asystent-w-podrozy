import { textLinkClass } from "@/components/site/text-link";
import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/shared/section-heading";
import { ClockIcon } from "@/components/site/icons";
import { SectionIntro } from "@/components/site/section-intro";
import { myFlow, processSteps, usualFlow, type ProcessStepId } from "@/content/home";
import { cn } from "@/lib/utils";

function PackageIllustration() {
  const row = "flex items-center justify-between rounded-tile px-3.5";
  return (
    <div className="grid w-full max-w-[210px] gap-2">
      <div
        className={cn(
          row,
          "border border-line-400 bg-white py-2.5 text-xs leading-none font-medium text-ink-500",
        )}
      >
        <span>City break</span>
        <span>349 zł</span>
      </div>
      <div
        className={cn(
          row,
          "scale-105 bg-navy-900 py-3 text-sm leading-none font-semibold text-white shadow-chip-lift",
        )}
      >
        <span>✓ Tydzień</span>
        <span>649 zł</span>
      </div>
      <div
        className={cn(
          row,
          "border border-line-400 bg-white py-2.5 text-xs leading-none font-medium text-ink-500",
        )}
      >
        <span>Dłuższa podróż</span>
        <span>990 zł</span>
      </div>
    </div>
  );
}

function FormIllustration() {
  const chip = "inline-flex h-8 items-center rounded-full px-3 text-xs leading-none";
  const on = cn(chip, "gap-1.25 bg-navy-900 font-semibold text-white");
  const off = cn(chip, "border-[1.5px] border-line-800 bg-white font-medium text-ink-900");
  return (
    <div className="flex max-w-[220px] flex-wrap justify-center gap-1.5">
      <span className={on}>✓ Portugalia</span>
      <span className={off}>Hiszpania</span>
      <span className={on}>✓ Wakacje</span>
      <span className={off}>maj 2027</span>
      <span className={off}>2 osoby</span>
    </div>
  );
}

function PayIllustration() {
  return (
    <div className="grid justify-items-center gap-2.5">
      <span className="text-xs leading-none font-extrabold tracking-[0.04em] text-ink-900">
        BLIK
      </span>
      <div className="flex gap-1">
        {["4", "8", "2", "9", "1", "5"].map((digit, index) => (
          <span
            key={index}
            className="grid h-8.5 w-6.5 place-items-center rounded-badge border-[1.5px] border-line-800 bg-white text-ui leading-none font-bold text-navy-900"
          >
            {digit}
          </span>
        ))}
      </div>
      <span className="inline-flex h-9 items-center rounded-full bg-coral-600 px-4.5 text-xs leading-none font-semibold text-white">
        Zapłać 649 zł
      </span>
    </div>
  );
}

function SendIllustration() {
  return (
    <div className="grid w-full max-w-[220px] gap-2.5">
      <div className="flex items-end gap-2">
        <span className="grid size-7 flex-none place-items-center rounded-full bg-navy-900 font-serif text-sm leading-none font-medium text-sand-400">
          A
        </span>
        <span className="rounded-input rounded-bl-tag border border-line-400 bg-white px-3 py-2.5 text-xs leading-[1.4] text-ink-900">
          Twój plan „Lizbona, 5 dni” jest gotowy – PDF w załączniku.
        </span>
      </div>
      <span className="inline-flex h-7 items-center gap-1.5 justify-self-end rounded-full bg-coral-100 px-2.5 text-caption font-semibold text-coral-900">
        <ClockIcon size={13} strokeWidth={2.4} />w ciągu 24 h
      </span>
    </div>
  );
}

function BookIllustration() {
  const line = "h-1.25 rounded-line bg-line-600";
  return (
    <div className="grid w-33 -rotate-4 gap-1.75 rounded-paper bg-white p-3.5 shadow-paper">
      <div className="flex items-center justify-between">
        <span className="font-serif text-xs leading-none font-medium text-navy-900">Lizbona</span>
        <span className="rounded-tag bg-coral-600 px-1.25 py-0.75 text-micro font-bold text-white">
          PDF
        </span>
      </div>
      <span className={cn(line, "w-[90%]")} />
      <span className={cn(line, "w-[70%]")} />
      <span className={cn(line, "w-[80%]")} />
      <span className="h-8.5 rounded-block bg-mist-100" />
      <span className={cn(line, "w-[60%]")} />
      <span className={cn(line, "w-[75%]")} />
    </div>
  );
}

const illustrations: Record<ProcessStepId, ReactNode> = {
  package: <PackageIllustration />,
  form: <FormIllustration />,
  pay: <PayIllustration />,
  send: <SendIllustration />,
  book: <BookIllustration />,
};

function FlowList({
  label,
  items,
  highlight,
}: {
  label: string;
  items: readonly string[];
  highlight?: string;
}) {
  const mine = Boolean(highlight);
  return (
    <ol aria-label={label} className="flex flex-wrap items-center gap-1.5">
      {[...items, ...(highlight ? [highlight] : [])].map((item, index, all) => (
        <li key={item} className="flex items-center gap-1.5">
          <span
            className={cn(
              "rounded-full text-sm leading-none",
              mine
                ? "px-3.5 py-2.25 font-semibold"
                : "border border-white/22 px-3 py-2 font-medium text-mist-300",
              mine && (item === highlight ? "bg-coral-600 text-white" : "bg-white text-navy-900"),
            )}
          >
            {item}
          </span>
          {index < all.length - 1 || !mine ? (
            <span aria-hidden="true" className={mine ? "text-sand-400" : "text-mist-600"}>
              →
            </span>
          ) : null}
        </li>
      ))}
      {mine ? null : (
        <li className="flex">
          <del className="block rounded-full border border-dashed border-coral-300 px-3 py-2 text-sm leading-none font-medium text-coral-300 decoration-coral-300">
            Druga płatność
          </del>
        </li>
      )}
    </ol>
  );
}

function ProcessSteps() {
  return (
    <section
      id="jak-to-dziala"
      aria-labelledby="jak-to-dziala-title"
      className="scroll-mt-header bg-white"
    >
      <div className="mx-auto max-w-page px-gutter py-section">
        <SectionIntro
          id="jak-to-dziala-title"
          eyebrow="Jak to działa"
          title="Jak zamówić plan podróży: trzy kroki po Twojej stronie"
          headingClassName="max-w-[640px]"
          className="mb-[clamp(36px,5vw,56px)]"
          aside={
            <>
              Wybierasz, wypełniasz, płacisz. Plan podróży w 24 godziny przygotowuję ja – bez maili
              w tę i z powrotem i bez drugiej płatności.{" "}
              <Link href="/jak-to-dziala" className={textLinkClass}>
                Cały proces krok po kroku
              </Link>
            </>
          }
        />

        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-5 gap-y-[clamp(28px,3vw,20px)] p-0">
          {processSteps.map((step, index) => (
            <li key={step.id} className="flex flex-col gap-4">
              <div
                aria-hidden="true"
                className="relative grid h-43 place-items-center overflow-hidden rounded-panel border border-line-200 bg-cream-50 p-4"
              >
                {illustrations[step.id]}
              </div>
              <div className="grid gap-2 px-1">
                <span
                  aria-hidden="true"
                  className="font-serif text-step-title leading-none font-medium text-coral-600 italic"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong className="text-step-title font-semibold text-navy-900">
                  {step.title}
                </strong>
                <span className="text-ui/[1.55] text-ink-600">{step.text}</span>
              </div>
            </li>
          ))}
        </ol>

        <div className="relative mt-[clamp(48px,6vw,72px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-center gap-[clamp(28px,4vw,56px)] overflow-hidden rounded-band bg-navy-900 p-[clamp(26px,4.5vw,52px)] text-white">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1200 360"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none absolute inset-0 opacity-18"
          >
            <path
              d="M-20 300 C 240 180, 420 340, 640 220 S 1000 60, 1240 110"
              className="stroke-sand-400"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
          </svg>
          <div className="relative grid gap-3.5">
            <Eyebrow tone="dark">Na czym polega różnica</Eyebrow>
            <h3 className="m-0 font-serif text-h3-band font-medium text-balance text-white">
              Jedna płatność na starcie,{" "}
              <em className="text-coral-300">cena za cały wyjazd do 4 osób</em>
            </h3>
          </div>
          <div className="relative grid gap-5.5">
            <div className="grid gap-2.5">
              <span className="text-caption font-semibold tracking-[0.12em] text-mist-400 uppercase">
                Zwykle
              </span>
              <FlowList label="Zwykle" items={usualFlow} />
            </div>
            <div className="h-px bg-white/14" />
            <div className="grid gap-2.5">
              <span className="text-caption font-semibold tracking-[0.12em] text-sand-400 uppercase">
                U mnie
              </span>
              <FlowList label="U mnie" items={myFlow} highlight="Gotowy plan" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { ProcessSteps };
