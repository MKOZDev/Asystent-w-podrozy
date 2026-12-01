"use client";

import Link from "next/link";
import { useState } from "react";
import type { FooterColumn } from "@/content/navigation";
import { cn } from "@/lib/utils";

export const footerHeadingClass =
  "m-0 font-sans text-caption font-semibold tracking-[0.14em] whitespace-nowrap uppercase text-sand-400";

export const footerLinkClass =
  "text-mist-300 no-underline decoration-1 underline-offset-4 hover:text-sand-400 hover:underline";

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-[rotate] duration-(--duration-accordion) ease-menu group-aria-expanded/toggle:rotate-180 motion-reduce:transition-none"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function LinkList({ column }: { column: FooterColumn }) {
  return (
    <ul
      className={cn(
        "m-0 list-none p-0 text-sm/normal",
        column.split ? "columns-2 gap-x-4" : "",
        column.collapsible
          ? ""
          : "flex flex-wrap justify-center gap-x-5 gap-y-2 sm:block sm:columns-1",
      )}
    >
      {column.links.map((link) => (
        <li
          key={link.href}
          className={cn("break-inside-avoid", column.collapsible ? "pb-1.5" : "sm:pb-1.5")}
        >
          <Link href={link.href} className={footerLinkClass}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterLinkGroup({ column }: { column: FooterColumn }) {
  const [open, setOpen] = useState(false);
  const panelId = `stopka-${column.id}`;

  if (!column.collapsible) {
    return (
      <nav aria-label={column.title} className="grid content-start gap-3 pt-6 sm:pt-0">
        <h2 className={cn(footerHeadingClass, "max-sm:sr-only")}>{column.title}</h2>
        <LinkList column={column} />
      </nav>
    );
  }

  return (
    <nav
      aria-label={column.title}
      className="grid content-start border-b border-white/12 sm:gap-3 sm:border-b-0"
    >
      <h2 className={footerHeadingClass}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group/toggle flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent p-0 text-left font-[inherit] tracking-[inherit] text-[inherit] uppercase sm:hidden"
        >
          {column.title}
          <ChevronIcon />
        </button>
        <span className="hidden sm:block">{column.title}</span>
      </h2>
      <div
        id={panelId}
        data-open={open ? "" : undefined}
        className="invisible grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-(--duration-accordion) ease-menu data-open:visible data-open:grid-rows-[1fr] motion-reduce:transition-none sm:visible sm:grid-rows-[1fr]"
      >
        <div className="-mx-1.5 min-h-0 overflow-hidden px-1.5 sm:overflow-visible">
          <div className="pt-1 pb-4 sm:p-0">
            <LinkList column={column} />
          </div>
        </div>
      </div>
    </nav>
  );
}

export { FooterLinkGroup };
