import { textLinkClass } from "@/components/site/text-link";
import Link from "next/link";
import { FaqAccordion } from "@/components/shared/faq-accordion";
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

        <FaqAccordion items={homeFaq} />
      </div>
    </section>
  );
}

export { HomeFaq };
