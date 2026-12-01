import { homeFaq, homeMeta } from "@/content/home";
import { footerColumns } from "@/content/navigation";
import {
  contentPages,
  getSectionPages,
  legalPages,
  pageLinks,
  relatedWithEssentials,
  sectionIds,
  topLevelSlugs,
} from "@/content/pages";
import { notFoundContent } from "@/content/pages/not-found";

const indexable = [
  { path: "/", title: homeMeta.title, description: homeMeta.description },
  ...contentPages,
  ...legalPages,
];
const all = [...indexable, { path: "/404", ...notFoundContent }];

const knownPaths = new Set([
  "/",
  ...contentPages.map((p) => p.path),
  ...legalPages.map((p) => p.path),
]);

function duplicates(values: readonly string[]) {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

describe("metadane podstron", () => {
  it("obejmuje stronę główną, 33 podstrony treściowe i 3 strony prawne", () => {
    expect(contentPages).toHaveLength(33);
    expect(legalPages).toHaveLength(3);
    expect(indexable).toHaveLength(37);
  });

  it("każda strona ma unikalny title", () => {
    expect(duplicates(all.map((page) => page.title))).toEqual([]);
  });

  it("każda strona ma unikalny description", () => {
    expect(duplicates(all.map((page) => page.description))).toEqual([]);
  });

  it("title kończy się nazwą marki, a title i description nie są puste", () => {
    for (const page of all) {
      expect(page.title, page.path).toMatch(/ \| Asystent w Podróży$/);
      expect(page.description.length, page.path).toBeGreaterThan(50);
    }
  });

  it("adresy są unikalne", () => {
    expect(duplicates(indexable.map((page) => page.path))).toEqual([]);
  });

  it("każdy H1 podstrony treściowej jest unikalny", () => {
    expect(duplicates(contentPages.map((page) => page.h1))).toEqual([]);
  });
});

describe("treści bez placeholderów i ocen", () => {
  const ownerPlaceholders = new Set([
    "[UZUPEŁNIJ: imię]",
    "[UZUPEŁNIJ: 2–3 zdania o sobie – skąd doświadczenie w planowaniu podróży, ile krajów, jakie kierunki znasz najlepiej. Bez liczb, których nie da się potwierdzić]",
    "[UZUPEŁNIJ: nazwa firmy, adres, NIP]",
  ]);
  const texts = JSON.stringify([homeMeta, homeFaq, contentPages, legalPages, notFoundContent]);

  it("zostawia tylko placeholdery danych właściciela", () => {
    const found = texts.match(/\[UZUPEŁNIJ[^\]]*\]/g) ?? [];
    expect(found.filter((value) => !ownerPlaceholders.has(value))).toEqual([]);
    expect(texts).not.toMatch(/lorem ipsum|\[Nazwa|\[data\]|Treść do uzupełnienia/i);
  });

  it("orientacyjne koszty mają dopisek o zależności od terminu", () => {
    for (const page of contentPages.filter((item) => item.path.startsWith("/kierunki/"))) {
      const costBlock = page.blocks.find((block) => block.heading.startsWith("Ile kosztuje"));
      if (!costBlock) continue;
      expect(costBlock.paragraphs?.[0], page.path).toMatch(/^Orientacyjnie, zależnie od terminu/);
    }
  });

  it("nie wspomina o opiniach Google, gwiazdkach ani ocenach", () => {
    expect(texts).not.toMatch(/opinie google|opinii z google|★★|\b5[.,]0\b|ocena klientów/i);
  });
});

describe("linkowanie wewnętrzne", () => {
  const internal = (href: string) =>
    href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("/?");

  it("linki wewnętrzne z treści, okruszków i stopki prowadzą do istniejących stron", () => {
    const hrefs = [
      ...contentPages.flatMap((page) => [
        ...pageLinks(page).map((link) => link.href),
        ...page.breadcrumbs.map((link) => link.href),
        page.cta.href,
      ]),
      ...notFoundContent.links.map((link) => link.href),
      ...footerColumns.flatMap((column) => column.links.map((link) => link.href)),
    ].filter((href) => internal(href) && !href.endsWith(".pdf"));
    expect(hrefs.filter((href) => !knownPaths.has(href))).toEqual([]);
  });

  it("landingi kierunków, rodzajów i pakietów linkują do cennika, przykładowego planu i FAQ", () => {
    for (const section of sectionIds) {
      for (const page of getSectionPages(section)) {
        const hrefs = new Set([
          ...page.blocks.flatMap((block) => block.links ?? []).map((link) => link.href),
          ...relatedWithEssentials(page).map((link) => link.href),
        ]);
        for (const target of ["/cennik", "/przykladowy-plan", "/faq"]) {
          expect(hrefs.has(target), `${page.path} → ${target}`).toBe(true);
        }
      }
    }
  });

  it("każda podstrona treściowa ma co najmniej 2 linki przychodzące", () => {
    const incoming = new Map<string, number>();
    const add = (href: string) => incoming.set(href, (incoming.get(href) ?? 0) + 1);
    footerColumns.forEach((column) => column.links.forEach((link) => add(link.href)));
    for (const page of contentPages) {
      new Set(
        [...pageLinks(page), ...relatedWithEssentials(page), ...page.breadcrumbs].map(
          (l) => l.href,
        ),
      ).forEach(add);
    }
    const weak = contentPages.filter((page) => (incoming.get(page.path) ?? 0) < 2);
    expect(weak.map((page) => page.path)).toEqual([]);
  });

  it("trasa [slug] obsługuje tylko strony najwyższego poziomu bez hubów", () => {
    expect(topLevelSlugs).not.toContain("kierunki");
    expect(topLevelSlugs).toContain("polityka-cookies");
    expect(topLevelSlugs).toContain("cennik");
  });
});
