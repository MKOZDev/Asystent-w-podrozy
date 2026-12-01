import { destinationPages } from "@/content/pages/destination-pages";
import { legalPages } from "@/content/pages/legal-pages";
import { packagePages } from "@/content/pages/package-pages";
import { servicePages } from "@/content/pages/service-pages";
import { tripKindPages } from "@/content/pages/trip-kind-pages";
import type { ContentPage, LegalPage, PageLink } from "@/content/pages/types";

export const sectionIds = ["kierunki", "rodzaje", "pakiety"] as const;
export type SectionId = (typeof sectionIds)[number];

const sectionChildren: Record<SectionId, readonly ContentPage[]> = {
  kierunki: destinationPages,
  rodzaje: tripKindPages,
  pakiety: packagePages,
};

export const contentPages: readonly ContentPage[] = [
  ...servicePages,
  ...packagePages,
  ...destinationPages,
  ...tripKindPages,
];

export { legalPages };

function isSectionId(slug: string): slug is SectionId {
  return (sectionIds as readonly string[]).includes(slug);
}

export const topLevelPages: readonly ContentPage[] = servicePages.filter(
  (page) => !isSectionId(page.slug),
);

export const topLevelSlugs: readonly string[] = [
  ...topLevelPages.map((page) => page.slug),
  ...legalPages.map((page) => page.slug),
];

export function getTopLevelPage(slug: string): ContentPage | undefined {
  return topLevelPages.find((page) => page.slug === slug);
}

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((page) => page.slug === slug);
}

export function getHubPage(section: SectionId): ContentPage {
  const page = servicePages.find((item) => item.slug === section);
  if (!page) throw new Error(`Brak strony hubu: ${section}`);
  return page;
}

export function getSectionPages(section: SectionId): readonly ContentPage[] {
  return sectionChildren[section];
}

export function getSectionPage(section: SectionId, slug: string): ContentPage | undefined {
  return sectionChildren[section].find((page) => page.slug === slug);
}

export const essentialLinks: readonly PageLink[] = [
  { label: "Cennik planu podróży", href: "/cennik" },
  { label: "Przykładowy plan PDF", href: "/przykladowy-plan" },
  { label: "Pytania o plan podróży", href: "/faq" },
];

export function pageLinks(page: ContentPage): readonly PageLink[] {
  return [...page.blocks.flatMap((block) => block.links ?? []), ...page.related];
}

export function relatedWithEssentials(page: ContentPage): readonly PageLink[] {
  const linked = new Set(pageLinks(page).map((link) => link.href));
  return [...page.related, ...essentialLinks.filter((link) => !linked.has(link.href))];
}

export const homeCrumb: PageLink = { label: "Strona główna", href: "/" };

export function breadcrumbTrail(
  page: Pick<ContentPage, "breadcrumbs" | "breadcrumbLabel" | "path">,
) {
  return [homeCrumb, ...page.breadcrumbs, { label: page.breadcrumbLabel, href: page.path }];
}

export const defaultSecondaryCta: PageLink = { label: "Zobacz cennik", href: "/cennik" };

export const defaultEndCta = {
  heading: "Gotowy plan w 24 godziny",
  text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.",
};
