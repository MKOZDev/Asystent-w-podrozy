import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { homeCrumb } from "@/content/pages";
import { legalPlaceholder } from "@/content/pages/legal-pages";
import type { LegalPage } from "@/content/pages/types";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

function LegalPageView({ page }: { page: LegalPage }) {
  return (
    <div className="mx-auto max-w-narrow px-gutter pt-[clamp(40px,6vw,80px)] pb-section">
      <JsonLd data={[breadcrumbJsonLd([homeCrumb, { label: page.h1, href: page.path }])]} />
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
        Ostatnia aktualizacja: {page.updatedAt}
      </p>
      <div className="grid gap-7">
        {page.sections.map((heading) => (
          <section key={heading} className="grid gap-2.5 border-b border-line-300 pb-7">
            <h2 className="m-0 font-sans text-lead-lg/[1.3] font-semibold text-navy-900">
              {heading}
            </h2>
            <p className="m-0 text-body/[1.6] text-ink-500">{legalPlaceholder}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

export { LegalPageView };
