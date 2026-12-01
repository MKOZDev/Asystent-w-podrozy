import Link from "next/link";
import { notFound } from "next/navigation";
import { legalMdxComponents } from "@/components/content/legal-mdx-components";
import { JsonLd } from "@/components/seo/json-ld";
import { getLegalDocument } from "@/content/legal";
import { homeCrumb } from "@/content/pages";
import type { LegalPage } from "@/content/pages/types";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

const updatedFormat = new Intl.DateTimeFormat("pl-PL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Warsaw",
});

export const draftNotice = "Wersja robocza – do weryfikacji przez prawnika";

function LegalPageView({ page }: { page: LegalPage }) {
  const document = getLegalDocument(page.slug);
  if (!document) notFound();
  const { Content, frontmatter } = document;

  return (
    <div className="mx-auto max-w-narrow px-gutter pt-[clamp(40px,6vw,80px)] pb-section">
      <JsonLd data={[breadcrumbJsonLd([homeCrumb, { label: page.h1, href: page.path }])]} />
      {frontmatter.draft ? (
        <p
          role="note"
          className="mt-0 mb-6 rounded-card-sm border border-sand-400 bg-sand-100 px-5 py-4 text-ui/[1.4] font-semibold text-gold-800"
        >
          {draftNotice}
        </p>
      ) : null}
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-2 text-ui font-semibold no-underline"
      >
        <span aria-hidden="true">←</span> Strona główna
      </Link>
      <h1 className="mt-4.5 mb-2.5 font-serif text-h1-legal font-medium text-navy-900">
        {page.h1}
      </h1>
      <p className="mt-0 mb-10 text-sm leading-none font-medium text-ink-500">
        Ostatnia aktualizacja:{" "}
        <time dateTime={frontmatter.updatedAt}>
          {updatedFormat.format(new Date(`${frontmatter.updatedAt}T12:00:00Z`))}
        </time>
      </p>
      <div className="border-b border-line-300 pb-7">
        <Content components={legalMdxComponents} />
      </div>
    </div>
  );
}

export { LegalPageView };
