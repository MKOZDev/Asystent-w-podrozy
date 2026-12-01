import sitemap from "@/app/sitemap";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  hasPlaceholder,
  organizationJsonLd,
  priceRange,
  serializeJsonLd,
  serviceJsonLd,
  websiteJsonLd,
} from "@/lib/seo/json-ld";
import { ogTitle } from "@/lib/seo/metadata";

describe("sitemap.xml", () => {
  const entries = sitemap();
  const paths = entries.map((entry) => new URL(entry.url).pathname);

  it("zawiera 37 adresów bez stron transakcyjnych", () => {
    expect(entries).toHaveLength(37);
    expect(paths.some((path) => /^\/(zamowienie|dziekuje|panel|api)/.test(path))).toBe(false);
  });

  it("zawiera huby, landingi i strony prawne", () => {
    expect(paths).toEqual(
      expect.arrayContaining([
        "/",
        "/kierunki",
        "/kierunki/wlochy",
        "/rodzaje/roadtrip",
        "/polityka-cookies",
      ]),
    );
  });
});

describe("metadane", () => {
  it("ustawia canonical, Open Graph i Twitter", () => {
    const meta = buildPageMetadata({
      title: "T | Asystent w Podróży",
      description: "D",
      path: "/cennik",
    });
    expect(meta.alternates?.canonical).toBe("/cennik");
    expect(meta.openGraph).toMatchObject({
      url: "/cennik",
      locale: "pl_PL",
      title: "T | Asystent w Podróży",
    });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
    expect(meta.robots).toBeUndefined();
  });

  it("noindex dla stron systemowych", () => {
    expect(
      buildPageMetadata({ title: "a", description: "b", path: "/x", noindex: true }).robots,
    ).toEqual({
      index: false,
      follow: false,
    });
  });

  it("obraz OG używa tytułu bez nazwy marki", () => {
    expect(ogTitle("Cennik | Asystent w Podróży")).toBe("Cennik");
  });
});

describe("JSON-LD", () => {
  it("Service ma AggregateOffer w PLN od 79 do 1290 zł", () => {
    expect(priceRange()).toMatchObject({ low: 7900, high: 129000 });
    expect(
      serviceJsonLd({ name: "Plan", description: "Opis", path: "/cennik" }).offers,
    ).toMatchObject({
      "@type": "AggregateOffer",
      priceCurrency: "PLN",
      lowPrice: "79.00",
      highPrice: "1290.00",
    });
  });

  it("Organization to ProfessionalService z sameAs i bez placeholderów danych firmy", () => {
    const org = organizationJsonLd();
    expect(org["@type"]).toBe("ProfessionalService");
    expect(org.priceRange).toBe("79–1290 zł");
    expect(Array.isArray(org.sameAs)).toBe(true);
    expect(JSON.stringify(org)).not.toMatch(/\[[^\]]*\]"/);
  });

  it("BreadcrumbList numeruje pozycje i używa adresów bezwzględnych", () => {
    const list = breadcrumbJsonLd([
      { label: "Strona główna", href: "/" },
      { label: "Cennik", href: "/cennik" },
    ]);
    expect(list.itemListElement).toEqual([
      expect.objectContaining({ position: 1, name: "Strona główna" }),
      expect.objectContaining({
        position: 2,
        name: "Cennik",
        item: expect.stringMatching(/\/cennik$/),
      }),
    ]);
  });

  it("FAQPage pomija placeholdery i zwraca null, gdy nic nie zostaje", () => {
    expect(hasPlaceholder("Weekendy: [UZUPEŁNIJ: zasady].")).toBe(true);
    expect(faqJsonLd([{ question: "P?", answer: "[UZUPEŁNIJ: x]" }])).toBeNull();
    expect(faqJsonLd([{ question: "P?", answer: "Tak." }])?.mainEntity).toHaveLength(1);
  });

  it("Article na przyszły blog", () => {
    const article = articleJsonLd({
      headline: "Tytuł",
      description: "Opis",
      path: "/blog/wpis",
      image: "/img/destination-italy-positano.jpg",
      datePublished: "2027-01-10",
      authorName: "Autor",
    });
    expect(article).toMatchObject({ "@type": "Article", dateModified: "2027-01-10" });
  });

  it("dane strukturalne nie zawierają ocen ani opinii", () => {
    const json = serializeJsonLd([
      organizationJsonLd(),
      websiteJsonLd(),
      serviceJsonLd({ name: "Plan", description: "Opis", path: "/" }),
    ]);
    expect(json).not.toMatch(/AggregateRating|"Review"|ratingValue|reviewCount/);
  });

  it("serializacja zabezpiecza znacznik script", () => {
    expect(serializeJsonLd({ "@type": "Thing", name: "</script>" })).not.toContain("</script>");
  });
});
