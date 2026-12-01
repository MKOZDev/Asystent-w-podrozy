import { expect, test } from "@playwright/test";

test.describe("linki wewnętrzne", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 1080, "wystarczy jeden przebieg");
  test.setTimeout(180_000);

  test("wszystkie linki ze stron z sitemap prowadzą do istniejących stron i sekcji", async ({
    page,
    request,
    baseURL,
  }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const pages = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => {
      const url = new URL(match[1] ?? "/");
      return url.pathname;
    });
    expect(pages.length).toBeGreaterThan(30);

    const hrefs = new Set<string>();
    for (const path of pages) {
      await page.goto(path);
      const found = await page
        .locator("a[href]")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
      for (const href of found) {
        if (href.startsWith("/") || href.startsWith("#")) {
          hrefs.add(href.startsWith("#") ? `${path}${href}` : href);
        }
      }
    }

    const broken: string[] = [];
    const anchors = new Map<string, Set<string>>();
    for (const href of hrefs) {
      const url = new URL(href, baseURL);
      const response = await request.get(url.pathname + url.search);
      if (response.status() >= 400) broken.push(`${href} → ${response.status()}`);
      if (url.hash) {
        const ids = anchors.get(url.pathname) ?? new Set<string>();
        ids.add(url.hash.slice(1));
        anchors.set(url.pathname, ids);
      }
    }
    expect(broken).toEqual([]);

    const missingAnchors: string[] = [];
    for (const [path, ids] of anchors) {
      await page.goto(path);
      for (const id of ids) {
        if ((await page.locator(`[id="${id}"]`).count()) === 0)
          missingAnchors.push(`${path}#${id}`);
      }
    }
    expect(missingAnchors).toEqual([]);
    expect([...hrefs].some((href) => href.includes("#opinie"))).toBe(false);
  });
});

test.describe("linki w stopce", () => {
  test("wszystkie grupy stopki zawierają linki do istniejących stron", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    const groups = ["Usługi", "Kierunki", "Rodzaje wyjazdów", "Informacje"];
    const hrefs: string[] = [];
    for (const name of groups) {
      const links = await footer
        .getByRole("navigation", { name })
        .locator("a[href]")
        .evaluateAll((items) => items.map((item) => item.getAttribute("href") ?? ""));
      expect(links.length, name).toBeGreaterThan(0);
      hrefs.push(...links);
    }
    expect(hrefs).toHaveLength(30);

    const broken: string[] = [];
    for (const href of hrefs) {
      const response = await request.get(href);
      if (response.status() >= 400) broken.push(`${href} → ${response.status()}`);
    }
    expect(broken).toEqual([]);
  });
});
