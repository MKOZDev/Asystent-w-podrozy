import { expect, test } from "@playwright/test";

test.describe("stopka – desktop", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 1024, "tylko od 1024 px");

  test("jest niska, ma 4 grupy linków w jednym rzędzie i dane firmy w dolnym pasku", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/cennik");
    const footer = page.getByRole("contentinfo");
    await footer.scrollIntoViewIfNeeded();

    const box = await footer.boundingBox();
    expect(box?.height ?? 0).toBeLessThanOrEqual(420);

    const tops = await footer
      .getByRole("navigation")
      .evaluateAll((navs) => navs.map((nav) => Math.round(nav.getBoundingClientRect().top)));
    expect(new Set(tops).size).toBe(1);
    await expect(footer.getByRole("button")).toHaveCount(0);
    for (const name of ["Usługi", "Kierunki", "Rodzaje wyjazdów", "Informacje"]) {
      await expect(footer.getByRole("heading", { level: 2, name })).toBeVisible();
    }

    const wrapped = await footer
      .locator("nav a, h2")
      .evaluateAll((items) => items.filter((item) => item.getClientRects().length > 1).length);
    expect(wrapped).toBe(0);

    const link = footer.getByRole("link", { name: "Wyspy Kanaryjskie" });
    await expect(link).toBeVisible();
    await expect(link).toHaveCSS("font-size", "14px");
    await link.hover();
    await expect(link).toHaveCSS("text-decoration-line", "underline");
    await expect(link).toHaveCSS("color", "rgb(230, 213, 184)");
  });
});

test.describe("stopka – mobile", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 640, "tylko poniżej 640 px");

  test("grupy linków są akordeonami obsługiwanymi klawiaturą", async ({ page }) => {
    await page.goto("/cennik");
    const footer = page.getByRole("contentinfo");
    const toggle = footer.getByRole("button", { name: "Kierunki" });
    const first = footer.getByRole("link", { name: "Włochy" });

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(first).toBeHidden();
    await expect(footer.getByRole("link", { name: "Regulamin" })).toBeVisible();

    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(first).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(first).toBeFocused();

    await toggle.focus();
    await page.keyboard.press("Space");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(first).toBeHidden();
  });

  test("przy prefers-reduced-motion rozwija bez animacji", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/cennik");
    const panel = page.locator("#stopka-kierunki");
    await expect(panel).toHaveCSS("transition-property", "none");
  });
});
