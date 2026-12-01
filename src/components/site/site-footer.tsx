import Link from "next/link";
import type { ReactNode } from "react";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/site/icons";
import { ExternalLink } from "@/components/site/external-link";
import { Logo } from "@/components/site/logo";
import { footerColumns } from "@/content/navigation";
import { siteConfig, type SocialId } from "@/lib/site";

const socialIcons: Record<SocialId, ReactNode> = {
  instagram: <InstagramIcon />,
  tiktok: <TikTokIcon />,
  facebook: <FacebookIcon />,
};

const headingClass =
  "font-sans text-caption font-semibold tracking-[0.14em] uppercase text-sand-400";
const linkClass = "text-mist-300 no-underline hover:text-white";

function SiteFooter() {
  const { company, contact, social } = siteConfig;

  return (
    <footer id="kontakt" className="scroll-mt-header bg-navy-950 text-mist-300">
      <div className="mx-auto max-w-page px-gutter pt-[clamp(56px,7vw,88px)] pb-7">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-x-8 gap-y-10 border-b border-white/12 pb-10">
          <div className="grid content-start gap-4">
            <Logo tone="dark" />
            <p className="m-0 text-sm leading-[1.6] text-mist-400">
              Asystent w Podróży nie jest organizatorem turystyki – przygotowuję plan, rezerwacje
              dokonujesz samodzielnie.
            </p>
          </div>

          <div className="grid content-start gap-3 text-ui">
            <span className={`${headingClass} mb-1`}>Kontakt</span>
            <a
              href={`mailto:${contact.email}`}
              className="text-white no-underline hover:text-sand-400"
            >
              {contact.email}
            </a>
            <span>{contact.hours}</span>
          </div>

          <div className="grid content-start gap-1.5 text-ui">
            <span className={`${headingClass} mb-2.5`}>Dane firmy</span>
            <span>{company.name}</span>
            <span>{company.address}</span>
            <span>NIP: {company.nip}</span>
          </div>

          {footerColumns.map((column, index) => {
            const id = `stopka-kolumna-${index + 1}`;
            return (
              <nav
                key={column.title}
                aria-labelledby={id}
                className="grid content-start gap-3 text-ui"
              >
                <span id={id} className={`${headingClass} mb-1`}>
                  {column.title}
                </span>
                <ul className="grid gap-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}

          {social.length > 0 ? (
            <div className="grid content-start gap-3">
              <span className={`${headingClass} mb-1`}>Social media</span>
              <ul className="flex gap-2.5">
                {social.map((item) => (
                  <li key={item.id}>
                    <ExternalLink
                      href={item.href}
                      aria-label={item.label}
                      className="grid size-11 place-items-center rounded-full border border-white/25 text-white hover:bg-white hover:text-navy-950"
                    >
                      {socialIcons[item.id]}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-6 text-xs leading-normal text-mist-500">
          <span>© 2026 Asystent w Podróży</span>
          <span>Sprzedawca zwolniony z VAT</span>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter };
