import Link from "next/link";
import type { PageLink } from "@/content/pages/types";

type BreadcrumbsProps = {
  items: readonly PageLink[];
};

function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Ścieżka nawigacji">
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1.5 p-0 text-sm/[1.4] font-medium text-ink-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-navy-900">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="text-ink-700 no-underline hover:text-coral-600">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export { Breadcrumbs };
