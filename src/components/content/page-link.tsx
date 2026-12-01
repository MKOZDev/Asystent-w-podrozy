import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "@/components/site/external-link";
import type { PageCta } from "@/content/pages/types";

type PageLinkProps = {
  link: PageCta;
  className?: string;
  children?: ReactNode;
};

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

function PageLinkAnchor({ link, className, children }: PageLinkProps) {
  const content = children ?? link.label;
  if (link.download) {
    return (
      <a href={link.href} download className={className}>
        {content}
      </a>
    );
  }
  if (isExternal(link.href)) {
    return (
      <ExternalLink href={link.href} className={className}>
        {content}
      </ExternalLink>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
}

export { PageLinkAnchor, isExternal };
