import { PageLinkAnchor } from "@/components/content/page-link";
import type { PageLink } from "@/content/pages/types";
import { cn } from "@/lib/utils";

const pillClass =
  "inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-navy-900 px-5 text-ui/[1.2] font-semibold text-navy-900 no-underline transition-colors hover:bg-navy-900 hover:text-white";

type LinkPillsProps = {
  links: readonly PageLink[];
  arrow?: boolean;
  className?: string;
};

function LinkPills({ links, arrow = true, className }: LinkPillsProps) {
  return (
    <ul className={cn("m-0 flex list-none flex-wrap gap-2.5 p-0", className)}>
      {links.map((link) => (
        <li key={`${link.href}-${link.label}`}>
          <PageLinkAnchor link={link} className={pillClass}>
            {link.label}
            {arrow ? <span aria-hidden="true">→</span> : null}
          </PageLinkAnchor>
        </li>
      ))}
    </ul>
  );
}

export { LinkPills };
