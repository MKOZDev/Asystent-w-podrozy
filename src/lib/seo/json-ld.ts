import type { FaqItem, PageLink } from "@/content/pages/types";
import { lengthPackages, otherPackages } from "@/features/pricing/catalog";
import { siteConfig } from "@/lib/site";

export type JsonLdNode = { "@context"?: string; "@type": string } & Record<string, unknown>;

const CONTEXT = "https://schema.org";
const PLACEHOLDER = /\[[^\]]*\]/;

export function hasPlaceholder(value: string): boolean {
  return PLACEHOLDER.test(value);
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

export const organizationId = `${siteConfig.url}/#organization`;

export function organizationJsonLd(): JsonLdNode {
  const { company, contact, social } = siteConfig;
  const hasCompany = ![company.name, company.address, company.nip].some(hasPlaceholder);
  const range = priceRange();
  return {
    "@context": CONTEXT,
    "@type": "ProfessionalService",
    "@id": organizationId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    email: contact.email,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    areaServed: { "@type": "Country", name: "Polska" },
    availableLanguage: "pl",
    priceRange: `${range.low / 100}–${range.high / 100} zł`,
    sameAs: social.map((link) => link.href),
    ...(hasCompany
      ? { legalName: company.name, taxID: company.nip, address: company.address }
      : {}),
  };
}

function toPln(grosze: number): string {
  return (grosze / 100).toFixed(2);
}

export function priceRange(): { low: number; high: number; count: number } {
  const prices = [
    ...lengthPackages.flatMap((pkg) => Object.values(pkg.prices)),
    ...otherPackages.filter((pkg) => !pkg.from).map((pkg) => pkg.price),
  ];
  return { low: Math.min(...prices), high: Math.max(...prices), count: prices.length };
}

export function serviceJsonLd(input: { name: string; description: string; path: string }) {
  const range = priceRange();
  return {
    "@context": CONTEXT,
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    serviceType: "Indywidualny plan podróży",
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "Polska" },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PLN",
      lowPrice: toPln(range.low),
      highPrice: toPln(range.high),
      offerCount: range.count,
      availability: "https://schema.org/InStock",
    },
  } satisfies JsonLdNode;
}

export function breadcrumbJsonLd(items: readonly PageLink[]): JsonLdNode {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function faqJsonLd(items: readonly FaqItem[]): JsonLdNode | null {
  const complete = items.filter(
    (item) => !hasPlaceholder(item.question) && !hasPlaceholder(item.answer),
  );
  if (complete.length === 0) return null;
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: complete.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export type ArticleInput = {
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
};

export function articleJsonLd(input: ArticleInput): JsonLdNode {
  return {
    "@context": CONTEXT,
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@type": "Person", name: input.authorName },
    publisher: { "@id": organizationId },
    inLanguage: "pl-PL",
  };
}

export function serializeJsonLd(data: JsonLdNode | readonly JsonLdNode[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function websiteJsonLd(): JsonLdNode {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    inLanguage: "pl-PL",
    publisher: { "@id": organizationId },
  };
}
