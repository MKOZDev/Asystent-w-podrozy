import { expect, test } from "@playwright/test";

const sectionHeadings = [
  "Jak zamówić plan podróży: trzy kroki po Twojej stronie",
  "Plan podróży na zamówienie – dla par, rodzin, solo i firm",
  "Ile kosztuje zaplanowanie podróży",
  "Zamów plan podróży",
  "Jak wygląda plan podróży – przykładowy PDF",
  "Asystent podróży online, biuro czy planowanie samemu?",
  "Pytania o plan podróży na zamówienie",
  "Gdzie lecimy?",
];

test.describe("strona główna", () => {
  test("ma treści i nagłówki z projektu bez błędów konsoli", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Indywidualny plan podróży w 24 h | Asystent w Podróży");

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText("Indywidualny plan podróży – Ty tylko się pakujesz");

    for (const name of sectionHeadings) {
      await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeAttached();
    }

    await expect(page.getByRole("contentinfo")).toContainText("NIP ");
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Regulamin" }),
    ).toHaveAttribute("href", "/regulamin");
    await expect(
      page.getByRole("contentinfo").getByRole("list", { name: "Social media" }),
    ).toHaveCount(0);

    expect(errors).toEqual([]);
  });

  test("nie pokazuje sekcji opinii ani śladów ocen", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#opinie")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: /opinie/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Opinie", exact: true })).toHaveCount(0);
    await expect(page.locator('a[href$="#opinie"]')).toHaveCount(0);
    await expect(page.locator("body")).not.toContainText(/opinie google|★/i);

    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.join("")).not.toMatch(/AggregateRating|"Review"/);
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute(
      "content",
      /opini|★|5\.0/i,
    );
  });

  test("porównanie przechodzi bezpośrednio w FAQ bez pustej sekcji", async ({ page }) => {
    await page.goto("/");
    const faq = page.locator("#faq");
    const previous = faq.locator("xpath=preceding-sibling::*[1]");
    await expect(previous.getByRole("heading", { level: 2 })).toHaveText(
      "Asystent podróży online, biuro czy planowanie samemu?",
    );
    const gap = await faq.evaluate((section) => {
      const prev = section.previousElementSibling;
      return prev ? section.getBoundingClientRect().top - prev.getBoundingClientRect().bottom : -1;
    });
    expect(gap).toBe(0);
  });

  test("bez NEXT_PUBLIC_SITE_INDEXABLE blokuje indeksowanie", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toMatch(/Disallow: \/\s*$/m);
  });

  test("ładuje z wysokim priorytetem tylko pierwsze zdjęcie hero", async ({ page }) => {
    await page.goto("/");
    const preloads = page.locator('link[rel="preload"][as="image"]');
    await expect(preloads).toHaveCount(1);
    await expect(preloads).toHaveAttribute("imagesrcset", /positano/);

    const eager = await page
      .locator("img")
      .evaluateAll(
        (images) => images.filter((img) => (img as HTMLImageElement).loading !== "lazy").length,
      );
    expect(eager).toBe(1);
  });

  test("serwuje zdjęcia jako AVIF lub WebP", async ({ request }) => {
    const avif = await request.get("/_next/image?url=%2Fimg%2Fcolosseum.jpg&w=640&q=75", {
      headers: { Accept: "image/avif,image/webp,*/*" },
    });
    expect(avif.headers()["content-type"]).toBe("image/avif");

    const webp = await request.get("/_next/image?url=%2Fimg%2Fcolosseum.jpg&w=640&q=75", {
      headers: { Accept: "image/webp,*/*" },
    });
    expect(webp.headers()["content-type"]).toBe("image/webp");
  });

  test("przełącznik zakresu zmienia ceny", async ({ page }) => {
    await page.goto("/");
    const tab = page.getByRole("tab", { name: "Lot + nocleg", exact: true });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#zakres-panel")).toContainText("249");
  });

  test("pauza w hero zatrzymuje cały ruch, także samolot na trasie", async ({ page }) => {
    await page.goto("/");
    const route = page.locator("#top svg[viewBox='0 0 1440 800']");
    const controls = page.getByRole("group", { name: "Pokaz zdjęć w nagłówku strony" });
    await controls.getByRole("button", { name: "Zatrzymaj film" }).click();
    await expect(controls.getByRole("button", { name: "Odtwórz film" })).toBeVisible();
    await expect
      .poll(() => route.evaluate((svg) => (svg as SVGSVGElement).animationsPaused()))
      .toBe(true);
    const states = await page
      .locator("#top [class*='animate-']")
      .evaluateAll((elements) => elements.map((el) => getComputedStyle(el).animationPlayState));
    expect(states.every((state) => state === "paused")).toBe(true);

    await controls.getByRole("button", { name: "Odtwórz film" }).click();
    await expect
      .poll(() => route.evaluate((svg) => (svg as SVGSVGElement).animationsPaused()))
      .toBe(false);
  });

  test("slajdy w CTA końcowym można zatrzymać", async ({ page }) => {
    await page.goto("/");
    const controls = page.getByRole("group", { name: "Pokaz zdjęć w sekcji „Gdzie lecimy?”" });
    await controls.scrollIntoViewIfNeeded();
    await controls.getByRole("button", { name: "Zatrzymaj film" }).click();
    await expect(controls.getByRole("button", { name: "Odtwórz film" })).toBeVisible();
    const states = await page
      .locator("section[aria-labelledby='cta-title'] [class*='animate-']")
      .evaluateAll((elements) => elements.map((el) => getComputedStyle(el).animationPlayState));
    expect(states.length).toBeGreaterThan(0);
    expect(states.every((state) => state === "paused")).toBe(true);
  });

  test("nie ma poziomego przewijania", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("pierwszy Tab pokazuje link do treści", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Przejdź do treści" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
  });
});

test.describe("strona główna – mobile", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1080, "tylko poniżej 1080 px");

  test("menu mobilne otwiera się i zamyka klawiszem Escape", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Otwórz menu" });
    await toggle.click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "Cennik" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Otwórz menu" })).toBeFocused();
  });

  test("pływający przycisk pojawia się po przewinięciu", async ({ page }) => {
    await page.goto("/");
    const fab = page.getByTestId("floating-order-button");
    await expect(fab).toBeHidden();
    await page.locator("#rodzaje").scrollIntoViewIfNeeded();
    await expect(fab).toBeVisible();
    await expect(fab).toHaveAttribute("href", "#zamow");
    await page.locator("#zamow").scrollIntoViewIfNeeded();
    await expect(fab).toBeHidden();
  });
});

test.describe("strona główna – desktop", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 1080, "tylko od 1080 px");

  test("ma menu główne i nie pokazuje pływającego przycisku", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Menu główne" });
    await expect(nav.getByRole("link", { name: "Jak to działa" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Otwórz menu" })).toBeHidden();
    await page.locator("#rodzaje").scrollIntoViewIfNeeded();
    await expect(page.getByTestId("floating-order-button")).toBeHidden();
  });
});
