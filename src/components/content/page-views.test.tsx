import { render } from "@testing-library/react";
import { ContentPageView } from "@/components/content/content-page-view";
import { draftNotice, LegalPageView } from "@/components/content/legal-page-view";
import { getLegalDocument } from "@/content/legal";
import { NotFoundView } from "@/components/content/not-found-view";
import { PricingScope } from "@/components/site/pricing-scope";
import { contentPages, legalPages } from "@/content/pages";

function headingLevels(container: HTMLElement) {
  return Array.from(container.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((el) =>
    Number(el.tagName.slice(1)),
  );
}

function expectSingleH1AndNoSkippedLevels(container: HTMLElement) {
  const levels = headingLevels(container);
  expect(levels.filter((level) => level === 1)).toHaveLength(1);
  expect(levels[0]).toBe(1);
  levels.forEach((level, index) => {
    if (index > 0) expect(level - (levels[index - 1] ?? 1)).toBeLessThanOrEqual(1);
  });
}

describe("szablony podstron", () => {
  it.each(contentPages.map((page) => [page.path, page] as const))(
    "%s ma jeden H1 i poprawną hierarchię nagłówków",
    (_path, page) => {
      const { container } = render(
        <ContentPageView
          page={page}
          afterFirstBlock={page.slug === "cennik" ? <PricingScope /> : null}
        />,
      );
      expectSingleH1AndNoSkippedLevels(container);
      expect(container.querySelector("h1")?.textContent).toBe(page.h1);
    },
  );

  it.each(legalPages.map((page) => [page.path, page] as const))("%s ma jeden H1", (_path, page) => {
    const { container } = render(<LegalPageView page={page} />);
    expectSingleH1AndNoSkippedLevels(container);
  });

  it.each(legalPages.map((page) => [page.path, page] as const))(
    "%s ma treść z MDX, datę aktualizacji i notę wersji roboczej",
    (_path, page) => {
      const document = getLegalDocument(page.slug);
      if (!document) throw new Error("brak treści");
      expect(document.frontmatter.draft).toBe(true);
      const { container, getByRole } = render(<LegalPageView page={page} />);
      expect(getByRole("note")).toHaveTextContent(draftNotice);
      expect(container.querySelectorAll("h2").length).toBeGreaterThan(1);
      expect(container.querySelector("time")).toHaveAttribute(
        "datetime",
        document.frontmatter.updatedAt,
      );
      expect(container.textContent).not.toMatch(/Treść do uzupełnienia|\[data\]/);
    },
  );

  it("404 ma jeden H1", () => {
    const { container } = render(<NotFoundView />);
    expectSingleH1AndNoSkippedLevels(container);
  });

  it("okruszki oznaczają bieżącą stronę i zaczynają się od strony głównej", () => {
    const page = contentPages.find((item) => item.path === "/kierunki/wlochy");
    if (!page) throw new Error("brak strony");
    const { getByRole } = render(<ContentPageView page={page} />);
    const nav = getByRole("navigation", { name: "Ścieżka nawigacji" });
    const items = Array.from(nav.querySelectorAll("li")).map((li) =>
      li.textContent?.replace("/", ""),
    );
    expect(items).toEqual(["Strona główna", "Kierunki", "Włochy"]);
    expect(nav.querySelector('[aria-current="page"]')?.textContent).toBe("Włochy");
  });

  it("przykładowy plan ma przyciski pobrania PDF", () => {
    const page = contentPages.find((item) => item.path === "/przykladowy-plan");
    if (!page) throw new Error("brak strony");
    const { getAllByRole } = render(<ContentPageView page={page} />);
    const downloads = getAllByRole("link").filter((link) => link.hasAttribute("download"));
    expect(downloads.map((link) => link.getAttribute("href"))).toEqual(
      expect.arrayContaining(["/przyklady/plan-pelny.pdf", "/przyklady/plan-lot-nocleg.pdf"]),
    );
  });

  it("FAQPage w JSON-LD pomija odpowiedzi z placeholderem", () => {
    const page = contentPages.find((item) => item.path === "/vouchery");
    if (!page) throw new Error("brak strony");
    const { container } = render(<ContentPageView page={page} />);
    const json = container.querySelector('script[type="application/ld+json"]')?.textContent ?? "";
    expect(json).toContain("FAQPage");
    expect(json).not.toContain("UZUPEŁNIJ");
  });
});
