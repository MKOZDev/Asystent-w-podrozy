import { buildMainNav, footerColumns, mainNav, sectionHref } from "@/content/navigation";
import { reviews } from "@/content/reviews";
import { siteFeatures } from "@/lib/site-config";

describe("flaga reviewsEnabled", () => {
  it("jest domyślnie wyłączona, a lista opinii pusta", () => {
    expect(siteFeatures.reviewsEnabled).toBe(false);
    expect(reviews).toEqual([]);
  });

  it("bez opinii menu nie ma pozycji ani kotwicy #opinie", () => {
    expect(mainNav.map((item) => item.label)).toEqual([
      "Jak to działa",
      "Cennik",
      "Przykładowy plan",
      "FAQ",
      "Kontakt",
    ]);
    expect(mainNav.map((item) => sectionHref(item, "/cennik"))).not.toContain("/#opinie");
  });

  it("po włączeniu opinii pozycja wraca przed FAQ", () => {
    expect(buildMainNav(true).map((item) => item.section)).toEqual([
      "jak-to-dziala",
      "cennik",
      "przykladowy-plan",
      "opinie",
      "faq",
      "kontakt",
    ]);
  });

  it("stopka nie linkuje do opinii", () => {
    const links = footerColumns.flatMap((column) => column.links);
    expect(links.filter((link) => /opini/i.test(`${link.label} ${link.href}`))).toEqual([]);
  });
});
