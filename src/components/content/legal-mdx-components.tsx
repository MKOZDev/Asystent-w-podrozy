import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function CompanyName() {
  return <>{siteConfig.company.name}</>;
}

function CompanyAddress() {
  return <>{siteConfig.company.address}</>;
}

function CompanyNip() {
  return <>{siteConfig.company.nip}</>;
}

function ContactEmail() {
  const { email } = siteConfig.contact;
  return (
    <a href={`mailto:${email}`} className="font-medium text-navy-900 underline">
      {email}
    </a>
  );
}

export const legalMdxComponents = {
  h2: ({ className, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className={cn(
        "m-0 mt-9 border-t border-line-300 pt-7 font-sans text-lead-lg/[1.3] font-semibold text-navy-900 first:mt-0 first:border-t-0 first:pt-0",
        className,
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p className={cn("m-0 mt-3 text-body/[1.65] text-ink-700", className)} {...props} />
  ),
  ul: ({ className, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className={cn(
        "m-0 mt-3 grid list-disc gap-2 pl-5 text-body/[1.65] text-ink-700 marker:text-ink-500 [&_ul]:mt-2",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className={cn(
        "m-0 mt-3 grid list-decimal gap-2 pl-5 text-body/[1.65] text-ink-700 marker:text-ink-500",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className={cn("pl-1", className)} {...props} />
  ),
  strong: ({ className, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong className={cn("font-semibold text-ink-900", className)} {...props} />
  ),
  a: ({ className, ...props }: ComponentPropsWithoutRef<"a">) => (
    <a className={cn("font-medium text-navy-900 underline", className)} {...props} />
  ),
  CompanyName,
  CompanyAddress,
  CompanyNip,
  ContactEmail,
} satisfies MDXComponents;
