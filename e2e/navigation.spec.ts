import { expect, test, type Page } from "@playwright/test";

const HEADER_HEIGHT = 72;

const sections = [
  { label: "Jak to działa", id: "jak-to-dziala" },
  { label: "Cennik", id: "cennik" },
  { label: "Przykładowy plan", id: "przykladowy-plan" },
  { label: "FAQ", id: "faq" },
];

async function expectSectionUnderHeader(page: Page, id: string) {
  await expect
    .poll(
      () =>
        page.evaluate(
          (target) =>
            Math.abs((document.getElementById(target)?.getBoundingClientRect().top ?? 0) - 72) <= 1,
          id,
        ),
      { timeout: 5000 },
    )
    .toBe(true);
}

test.describe("nawigacja po sekcjach", () => {
  test("html ma płynne przewijanie, wyłączone przy prefers-reduced-motion", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
    await expect(page.locator("header")).toHaveCSS("height", `${HEADER_HEIGHT}px`);
    await expect(page.locator("#cennik")).toHaveCSS("scroll-margin-top", `${HEADER_HEIGHT}px`);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  });

  test("przycisk w sekcji #zamow prowadzi do /zamowienie", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.locator("#zamow").getByRole("link", { name: "Przejdź do zamówienia" }),
    ).toHaveAttribute("href", "/zamowienie");
  });
});

test.describe("nawigacja – desktop", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 1080, "tylko od 1080 px");

  test("menu przewija do sekcji pod headerem i podświetla aktywną pozycję", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Menu główne" });

    for (const { label, id } of sections) {
      const link = nav.getByRole("link", { name: label, exact: true });
      await expect(link).toHaveAttribute("href", `#${id}`);
      await link.click();
      await expectSectionUnderHeader(page, id);
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(link).toHaveAttribute("aria-current", "location");
      await expect(nav.locator('[aria-current="location"]')).toHaveCount(1);
    }

    await page.getByRole("link", { name: "Zamów plan", exact: true }).first().click();
    await expectSectionUnderHeader(page, "zamow");
    await expect(nav.locator('[aria-current="location"]')).toHaveCount(0);
  });

  test("aktywna pozycja zmienia się przy ręcznym przewijaniu", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Menu główne" });
    await expect(nav.locator('[aria-current="location"]')).toHaveCount(0);

    await page.evaluate(() => {
      const target = document.getElementById("przykladowy-plan");
      if (target) window.scrollTo({ top: target.offsetTop, behavior: "instant" });
    });
    await expect(nav.getByRole("link", { name: "Przykładowy plan", exact: true })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });
});

test.describe("menu mobilne", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1080, "tylko poniżej 1080 px");

  test("panel jest zawsze w DOM i ukryty po zamknięciu", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Otwórz menu" });
    await expect(toggle).toHaveAttribute("aria-controls", "menu-mobilne");
    const panel = page.locator("#menu-mobilne");
    await expect(panel).toHaveCount(1);
    await expect(panel).toBeHidden();
    await expect(panel).toHaveAttribute("inert", "");
  });

  test("otwiera pełnoekranowy panel od burgera, blokuje stronę i trzyma fokus", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();

    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    const close = page.getByRole("button", { name: "Zamknij menu" });
    await expect(menu).toHaveAttribute("data-state", "open");
    await expect(close).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toHaveCSS("clip-path", /^circle\(150% at /);
    await expect(menu).toHaveCSS("transition-timing-function", "cubic-bezier(0.65, 0, 0.35, 1)");
    await expect(menu).toHaveCSS("background-color", "rgb(12, 34, 54)");
    expect(await menu.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 844 });

    const box = await close.boundingBox();
    expect(box?.width).toBe(44);
    expect(box?.height).toBe(44);
    const topmost = await page.evaluate(
      ({ x, y }) => document.elementFromPoint(x, y)?.closest("button")?.getAttribute("aria-label"),
      { x: (box?.x ?? 0) + 22, y: (box?.y ?? 0) + 22 },
    );
    expect(topmost).toBe("Zamknij menu");

    await expect(menu.getByRole("link").first()).toBeFocused();
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
    await expect(page.locator("main")).toHaveAttribute("inert", "");

    const focusable = menu.locator("[data-menu-focus]");
    await focusable.last().focus();
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(focusable.last()).toBeFocused();
  });

  test("pozycje wjeżdżają kaskadowo, a CTA, e-mail i social na końcu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toHaveAttribute("data-state", "open");

    const delays = await menu.evaluate((nav) =>
      Array.from(nav.querySelectorAll<HTMLElement>("[class*='stagger-']"))
        .filter((element) => /\bstagger-\d\b/.test(element.className))
        .map((element) => Math.round(parseFloat(getComputedStyle(element).transitionDelay) * 1000)),
    );
    expect(delays.length).toBeGreaterThanOrEqual(7);
    expect(delays).toEqual(delays.map((_, index) => 200 + index * 60));
    await expect(menu.getByRole("listitem").first()).toHaveCSS("opacity", "1");
    await expect(menu.getByText("01", { exact: true })).toHaveCSS("color", "rgb(244, 185, 166)");
    await expect(menu.getByRole("link", { name: "Zamów plan" })).toBeVisible();
  });

  test("Esc zamyka menu animacją i oddaje fokus burgerowi", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toHaveAttribute("data-state", "open");
    await page.keyboard.press("Escape");
    await expect(page.locator("#menu-mobilne")).toHaveAttribute("data-state", "closing");
    await expect(page.getByRole("button", { name: "Otwórz menu" })).toBeFocused();
    await expect(page.locator("#menu-mobilne")).toBeHidden();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");
    await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  });

  test("link najpierw zamyka menu, potem przewija do sekcji", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toHaveAttribute("data-state", "open");
    await menu.getByRole("link", { name: "FAQ" }).click();

    await expect(page.locator("#menu-mobilne")).toHaveAttribute("data-state", "closing");
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator("#menu-mobilne")).toBeHidden();
    await expectSectionUnderHeader(page, "faq");
    await expect(page).toHaveURL(/#faq$/);
    await expect(page.getByRole("button", { name: "Otwórz menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  test("przy prefers-reduced-motion tylko fade bez clip-path i kaskady", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toHaveAttribute("data-state", "open");
    await expect(menu).toHaveCSS("clip-path", "none");
    await expect(menu).toHaveCSS("transition-property", "opacity");
    await expect(menu).toHaveCSS("transition-duration", "0.15s");
    await expect(menu).toHaveCSS("opacity", "1");
    await expect(menu.getByRole("listitem").first()).toHaveCSS("transition-property", "none");
    await page.keyboard.press("Escape");
    await expect(page.locator("#menu-mobilne")).toBeHidden();
    await expect(page.getByRole("button", { name: "Otwórz menu" })).toBeFocused();
  });
});
