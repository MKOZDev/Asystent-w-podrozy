export type PageLink = { label: string; href: string };

export type PageCta = PageLink & { download?: boolean };

export type PageImage = { src?: string; alt: string };

export type ContentCard = { heading: string; paragraphs: readonly string[] };

export type ContentTable = { head: readonly string[]; rows: readonly (readonly string[])[] };

export type ContentBlock = {
  heading: string;
  paragraphs?: readonly string[];
  table?: ContentTable;
  cards?: readonly ContentCard[];
  bullets?: readonly string[];
  links?: readonly PageLink[];
};

export type FaqItem = { question: string; answer: string };

export type ContentPage = {
  slug: string;
  path: string;
  title: string;
  description: string;
  keyphrase: string;
  keyphrases: readonly string[];
  h1: string;
  lead: string;
  breadcrumbLabel: string;
  breadcrumbs: readonly PageLink[];
  cta: PageCta;
  secondaryCta?: PageCta;
  image: PageImage | null;
  blocks: readonly ContentBlock[];
  faq: readonly FaqItem[];
  related: readonly PageLink[];
  endCta?: { heading: string; text: string };
};

export type LegalPage = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  updatedAt: string;
  sections: readonly string[];
};
