import { textLinkClass } from "@/components/site/text-link";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { homeFaq } from "@/content/home";
import { siteConfig } from "@/lib/site";

function HomeFaq() {
  const email = siteConfig.contact.email;
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-header bg-white">
      <div className="mx-auto grid max-w-page grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-[clamp(32px,5vw,72px)] px-gutter py-section">
        <div className="grid content-start gap-4">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Pytania o plan podróży na zamówienie"
            className="gap-4"
          />
          <p className="m-0 max-w-[360px] text-body text-ink-600">
            Nie ma tu Twojego pytania? Napisz na{" "}
            <a href={`mailto:${email}`} className={textLinkClass}>
              {email}
            </a>{" "}
            – odpowiem.{" "}
            <Link href="/faq" className={textLinkClass}>
              Wszystkie pytania
            </Link>
          </p>
        </div>

        <div className="grid border-t border-line-300">
          {homeFaq.map((item, index) => (
            <details
              key={item.question}
              name="faq"
              open={index === 0}
              className="group border-b border-line-300"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-body-lg/[1.35] font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="grid size-9 flex-none place-items-center rounded-full bg-sand-100 text-title-sm leading-none font-normal text-navy-900 group-open:bg-navy-900 group-open:text-white"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="m-0 pr-13 pb-5.5 text-body/[1.6] text-pretty text-ink-700">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export { HomeFaq };
