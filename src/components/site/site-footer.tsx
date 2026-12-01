import { ExternalLink } from "@/components/site/external-link";
import { FooterLinkGroup } from "@/components/site/footer-link-group";
import { SocialIcon } from "@/components/site/icons";
import { Logo } from "@/components/site/logo";
import { footerColumns } from "@/content/navigation";
import { siteConfig } from "@/lib/site";

function Separator({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={className}>
      ·
    </span>
  );
}

function SiteFooter() {
  const { company, contact, social } = siteConfig;

  return (
    <footer id="kontakt" className="scroll-mt-header bg-navy-950 text-mist-300">
      <div className="mx-auto max-w-page px-gutter pt-footer-top pb-6">
        <div className="grid gap-y-8 sm:gap-y-10 lg:gap-x-6 xl:grid-cols-12">
          <div className="grid content-start gap-4 sm:grid-cols-2 sm:gap-x-6 xl:col-span-3 xl:grid-cols-1">
            <div className="grid content-start gap-4">
              <Logo tone="dark" />
              <p className="m-0 max-w-[340px] text-sm leading-[1.6] text-mist-400">
                Asystent w Podróży nie jest organizatorem turystyki – przygotowuję plan, rezerwacje
                dokonujesz samodzielnie.
              </p>
            </div>
            <address className="grid content-start gap-1 text-sm/normal not-italic sm:pt-1 xl:pt-0">
              <a
                href={`mailto:${contact.email}`}
                className="justify-self-start font-medium text-white no-underline decoration-1 underline-offset-4 hover:text-sand-400 hover:underline"
              >
                {contact.email}
              </a>
              <span>{contact.hours}</span>
            </address>
          </div>

          <div className="grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)_auto_auto] xl:col-span-9">
            {footerColumns.map((column) => (
              <FooterLinkGroup key={column.id} column={column} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-white/12 pt-5 text-center text-xs leading-normal text-mist-500 sm:mt-10 sm:items-start sm:text-left lg:flex-row lg:items-center lg:justify-between">
          <p className="m-0 grid gap-y-1 sm:block">
            <span className="sm:inline">
              © 2026 Asystent w Podróży <Separator /> {company.name}
            </span>
            <span className="sm:inline">
              <span className="hidden sm:inline">
                {" "}
                <Separator />{" "}
              </span>
              {company.address} <Separator />{" "}
              <span className="whitespace-nowrap">NIP {company.nip}</span>
            </span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-start">
            <span className="whitespace-nowrap">Sprzedawca zwolniony z VAT</span>
            {social.length > 0 ? (
              <ul aria-label="Social media" className="m-0 flex list-none gap-2 p-0">
                {social.map((item) => (
                  <li key={item.id}>
                    <ExternalLink
                      href={item.href}
                      aria-label={item.label}
                      className="grid size-11 place-items-center rounded-full border border-white/25 text-white hover:bg-white hover:text-navy-950 sm:size-9"
                    >
                      <SocialIcon id={item.id} size={18} />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter };
