import { expect, test } from "@playwright/test";

test.describe("/styleguide", () => {
  test("renderuje się bez błędów i jest wykluczony z indeksowania", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto("/styleguide");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle("Styleguide | Asystent w Podróży");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pl");
    await expect(page.getByRole("heading", { level: 1, name: "Styleguide" })).toBeVisible();

    for (const name of ["Kolory", "Typografia", "Przyciski", "Pola formularza", "Karty"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test("stosuje tokeny z projektu", async ({ page }) => {
    await page.goto("/styleguide");

    const body = page.locator("body");
    await expect(body).toHaveCSS("background-color", "rgb(251, 247, 240)");
    await expect(body).toHaveCSS("color", "rgb(27, 39, 51)");

    const cta = page.getByRole("button", { name: "Zamów plan podróży" });
    await expect(cta).toHaveCSS("background-color", "rgb(191, 77, 51)");
    await expect(cta).toHaveCSS("min-height", "58px");

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCSS("font-family", /Newsreader/);
  });

  test("chip przełącza stan i pole z błędem ma powiązany komunikat", async ({ page }) => {
    await page.goto("/styleguide");

    const chip = page.getByRole("button", { name: "Hiszpania" });
    await expect(chip).toHaveAttribute("aria-pressed", "false");
    await chip.click();
    await expect(chip).toHaveAttribute("aria-pressed", "true");

    const email = page.getByLabel("E-mail");
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toHaveAccessibleDescription(
      "Sprawdź adres e-mail – na niego wyślę plan PDF.",
    );
  });

  test("focus klawiatury jest widoczny także na granatowym tle", async ({ page, isMobile }) => {
    test.skip(isMobile, "nawigacja klawiaturą tylko na desktopie");
    await page.goto("/styleguide");

    const button = page.getByRole("button", { name: "Zobacz cennik" }).last();
    await button.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");

    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("outline-style", "solid");
    await expect(button).toHaveCSS("box-shadow", /rgb\(255, 255, 255\) 0px 0px 0px 2px/);
  });
});
