import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FormDemo } from "@/components/styleguide/form-demo";
import {
  colorGroups,
  radiusSamples,
  shadowSamples,
  typeSamples,
} from "@/components/styleguide/styleguide-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Styleguide | Asystent w Podróży",
  description: "Podgląd tokenów i komponentów interfejsu.",
  robots: { index: false, follow: false },
};

function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={className}>
      <div className="mx-auto grid max-w-page gap-10 px-gutter py-section">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} />
        {children}
      </div>
    </section>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-4.5 animate-spin-slow rounded-full border-[2.5px] border-white/40 border-t-white"
    />
  );
}

export default function StyleguidePage() {
  return (
    <main>
      <header className="bg-navy-900 text-white">
        <div className="mx-auto grid max-w-page gap-4 px-gutter py-section-sm">
          <span className="text-eyebrow text-sand-400 uppercase">System wizualny</span>
          <h1 className="m-0 font-serif text-h1 font-medium text-white">Styleguide</h1>
          <p className="m-0 max-w-prose text-lead text-white">
            Tokeny z <code className="font-mono">src/styles/tokens.css</code> i komponenty
            odwzorowane z projektu w folderze design/. Strona techniczna, niewidoczna dla
            wyszukiwarek.
          </p>
        </div>
      </header>

      <Section id="kolory" eyebrow="Tokeny" title="Kolory" className="bg-white">
        <div className="grid gap-10">
          {colorGroups.map((group) => (
            <div key={group.title} className="grid gap-4">
              <h3 className="m-0 font-serif text-card-title font-medium text-navy-900">
                {group.title}
              </h3>
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(46%,180px),1fr))] gap-4 p-0">
                {group.swatches.map((swatch) => (
                  <li
                    key={swatch.token}
                    className="grid overflow-hidden rounded-control border border-line-400 bg-white"
                  >
                    <span className={`block h-20 border-b border-line-400 ${swatch.className}`} />
                    <span className="grid gap-1 p-3">
                      <strong className="text-ui font-semibold text-ink-900">{swatch.token}</strong>
                      <span className="font-mono text-xs text-ink-600">{swatch.hex}</span>
                      <span className="text-xs text-ink-500">{swatch.usage}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="typografia" eyebrow="Tokeny" title="Typografia">
        <div className="grid gap-2 text-body text-ink-700">
          <p className="m-0">
            <strong className="font-serif text-card-title font-medium text-navy-900">
              Newsreader
            </strong>{" "}
            – nagłówki, ceny, cytaty, logo. Kursywa:{" "}
            <em className="font-serif text-card-title text-coral-600">w Podróży</em>
          </p>
          <p className="m-0">
            <strong className="font-semibold text-ink-900">Figtree</strong> – tekst, interfejs,
            przyciski, formularze. Polskie znaki: zażółć gęślą jaźń ZAŻÓŁĆ GĘŚLĄ JAŹŃ.
          </p>
        </div>
        <ul className="m-0 grid list-none gap-0 p-0">
          {typeSamples.map((sample) => (
            <li
              key={sample.token}
              className="grid gap-3 border-t border-line-300 py-6 md:grid-cols-[220px_1fr] md:gap-8"
            >
              <span className="grid content-start gap-1">
                <code className="font-mono text-sm text-navy-900">{sample.token}</code>
                <span className="text-xs text-ink-500">{sample.spec}</span>
              </span>
              <span className={`m-0 text-balance ${sample.className}`}>{sample.sample}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="przyciski" eyebrow="Komponenty" title="Przyciski" className="bg-white">
        <div className="grid gap-8">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="cta" size="xl">
              Zamów plan podróży
              <ArrowRightIcon className="size-4.5" strokeWidth={2.2} aria-hidden="true" />
            </Button>
            <Button size="lg">
              Dalej
              <ArrowRightIcon className="size-4.5" strokeWidth={2.2} aria-hidden="true" />
            </Button>
            <Button variant="outline" size="lg">
              Zobacz cennik
            </Button>
            <Button variant="secondary" size="lg">
              ← Wstecz
            </Button>
            <Button variant="link">Pełny cennik w tabeli</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="cta" size="sm">
              Zamów plan
            </Button>
            <Button variant="outline">Zobacz wariant</Button>
            <Button variant="outline" size="md">
              Wybieram
            </Button>
            <Button variant="cta" size="pay" disabled aria-busy="true">
              <Spinner />
              Przetwarzam płatność…
            </Button>
            <Button disabled size="lg">
              Nieaktywny
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-band bg-navy-900 p-8">
            <Button variant="cta" size="xl">
              Zamów plan
            </Button>
            <Button variant="outline-light" size="xl">
              Zobacz cennik
            </Button>
          </div>
        </div>
      </Section>

      <Section id="formularz" eyebrow="Komponenty" title="Pola formularza" className="bg-sand-100">
        <div className="mx-auto w-full max-w-form">
          <FormDemo />
        </div>
      </Section>

      <Section id="karty" eyebrow="Komponenty" title="Karty" className="bg-white">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] items-stretch gap-4">
          <Card className="bg-cream-50">
            <CardHeader>
              <CardTitle>City break</CardTitle>
              <CardDescription>do 4 dni</CardDescription>
            </CardHeader>
            <CardContent className="gap-1.5 border-y border-line-700 py-3.5">
              <span className="font-serif text-price font-medium text-navy-900">349 zł</span>
              <span className="text-xs font-medium text-ink-600">Pełny plan · za cały wyjazd</span>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="md" className="w-full">
                Wybieram
              </Button>
            </CardFooter>
          </Card>

          <Card className="border-navy-900 bg-navy-900 text-white shadow-featured">
            <span className="text-eyebrow text-coral-300 uppercase">Najczęściej wybierany</span>
            <CardHeader>
              <CardTitle className="text-white">Tydzień</CardTitle>
              <CardDescription className="text-mist-300">5–8 dni</CardDescription>
            </CardHeader>
            <CardContent className="gap-1.5 border-y border-white/16 py-3.5">
              <span className="font-serif text-price font-medium">649 zł</span>
              <span className="text-xs font-medium text-mist-300">Pełny plan · za cały wyjazd</span>
            </CardContent>
            <CardFooter>
              <Button variant="cta" size="md" className="w-full">
                Wybieram
              </Button>
            </CardFooter>
          </Card>

          <figure className="m-0 flex flex-col gap-3.5 rounded-card bg-white p-6 shadow-card">
            <span
              role="img"
              aria-label="Ocena 5 na 5"
              className="text-body-lg leading-none tracking-[3px] text-star-500"
            >
              ★★★★★
            </span>
            <blockquote className="m-0 flex-1 font-serif text-quote text-ink-900">
              „Treść opinii z Google – do uzupełnienia prawdziwą opinią klienta.”
            </blockquote>
            <figcaption className="grid gap-0.5 text-ui font-semibold text-navy-900">
              Imię klienta
              <span className="text-sm font-normal text-ink-500">Kierunek · długość wyjazdu</span>
            </figcaption>
          </figure>

          <Card className="justify-between rounded-card-sm bg-cream-50">
            <CardHeader>
              <CardTitle>Sprawdzenie Twojego planu</CardTitle>
              <CardDescription className="leading-normal font-normal">
                Zweryfikuję plan, który już masz, i dam konkretne poprawki.
              </CardDescription>
            </CardHeader>
            <CardFooter className="justify-between">
              <span className="font-serif text-card-title font-medium text-navy-900">79 zł</span>
              <Button variant="outline">Wybieram</Button>
            </CardFooter>
          </Card>
        </div>
      </Section>

      <Section id="promienie" eyebrow="Tokeny" title="Promienie i cienie">
        <div className="grid gap-10">
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-4 p-0">
            {radiusSamples.map((radius) => (
              <li key={radius.token} className="grid justify-items-start gap-2">
                <span
                  className={`block size-24 border-[1.5px] border-navy-900 bg-sand-200 ${radius.className}`}
                />
                <code className="font-mono text-xs text-navy-900">{radius.token}</code>
                <span className="text-xs text-ink-500">{radius.value}</span>
              </li>
            ))}
          </ul>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-8 p-0">
            {shadowSamples.map((shadow) => (
              <li key={shadow.token} className="grid gap-3">
                <span className={`block h-28 rounded-card bg-white ${shadow.className}`} />
                <code className="font-mono text-xs text-navy-900">{shadow.token}</code>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </main>
  );
}
