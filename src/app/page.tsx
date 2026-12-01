import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Indywidualny plan podróży w 24 h | Asystent w Podróży",
  description:
    "Indywidualny plan podróży na zamówienie: loty, noclegi, atrakcje i kosztorys w PDF z linkami. Plan w 24 h, płatność online, od 149 zł za wyjazd.",
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

export default function HomePage() {
  return (
    <main className="mx-auto grid max-w-narrow gap-6 px-gutter py-section">
      <h1 className="font-serif text-h1 font-medium text-navy-900">Asystent w Podróży</h1>
      <p className="text-lead text-ink-800">
        Strona w budowie. Podgląd systemu wizualnego:{" "}
        <Link href="/styleguide" className="font-semibold">
          styleguide
        </Link>
        .
      </p>
    </main>
  );
}
