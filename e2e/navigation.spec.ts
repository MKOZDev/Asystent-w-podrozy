import { expect, test, type Page } from "@playwright/test";

const HEADER_HEIGHT = 72;

const sections = [
  { label: "Jak to działa", id: "jak-to-dziala" },
  { label: "Cennik", id: "cennik" },
  { label: "Przykładowy plan", id: "przykladowy-plan" },
  { label: "Opinie", id: "opinie" },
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
      const target = document.getElementById("opinie");
      if (target) window.scrollTo({ top: target.offsetTop, behavior: "instant" });
    });
    await expect(nav.getByRole("link", { name: "Opinie", exact: true })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });
});

test.describe("menu mobilne", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1080, "tylko poniżej 1080 px");

  test("otwiera drawer, blokuje stronę i trzyma fokus", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Otwórz menu" });
    await expect(toggle).toHaveAttribute("aria-controls", "menu-mobilne");
    await toggle.click();

    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toBeVisible();
    await expect(menu).toHaveCSS("opacity", "1");
    await expect(page.getByRole("button", { name: "Zamknij menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(menu.getByRole("link").first()).toBeFocused();
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
    await expect(page.locator("main")).toHaveAttribute("inert", "");

    await menu.getByRole("link", { name: "Kontakt" }).focus();
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Asystent w Podróży – strona główna" }),
    ).toBeFocused();
  });

  test("zamyka się po kliknięciu w tło", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toBeVisible();
    await page.mouse.click(195, 780);
    await expect(menu).toBeHidden();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");
    await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  });

  test("link zamyka menu i przewija do sekcji", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await menu.getByRole("link", { name: "FAQ" }).click();
    await expect(menu).toBeHidden();
    await expectSectionUnderHeader(page, "faq");
    await expect(page.getByRole("button", { name: "Otwórz menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  test("bez animacji przy prefers-reduced-motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    const menu = page.getByRole("navigation", { name: "Menu mobilne" });
    await expect(menu).toHaveCSS("transition-property", "none");
    await expect(page.getByRole("button", { name: "Zamknij menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
  });
});
