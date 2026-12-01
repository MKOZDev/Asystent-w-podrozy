import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { FloatingOrderButton } from "@/components/site/floating-order-button";
import { MenuProvider } from "@/components/site/menu-context";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { organizationJsonLd } from "@/lib/seo/json-ld";
import { siteConfig } from "@/lib/site";

function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MenuProvider>
      <JsonLd data={[organizationJsonLd()]} />
      <a
        href="#tresc"
        className="sr-only z-50 rounded-full bg-cta px-5 py-3 font-semibold text-cta-foreground no-underline hover:text-cta-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Przejdź do treści
      </a>
      <SiteHeader contactEmail={siteConfig.contact.email} social={siteConfig.social} />
      <main id="tresc" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <FloatingOrderButton />
    </MenuProvider>
  );
}

export { SiteShell };
