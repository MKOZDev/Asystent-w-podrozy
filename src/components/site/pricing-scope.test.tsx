import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PricingScope } from "@/components/site/pricing-scope";
import { resetPricingScope } from "@/components/site/pricing-scope-store";

vi.mock("next/link", () => ({
  default: ({ href, ...props }: ComponentProps<"a"> & { href: string }) => (
    <a href={href} {...props} />
  ),
}));

afterEach(() => {
  resetPricingScope();
});

function weekCard() {
  const heading = screen.getByRole("heading", { level: 3, name: "Tydzień" });
  const card = heading.closest("li");
  if (!card) throw new Error("Brak karty Tydzień");
  return within(card);
}

describe("PricingScope", () => {
  it("domyślnie pokazuje pełny plan i cenę 649 zł", () => {
    render(<PricingScope />);
    expect(screen.getByRole("tab", { name: "Pełny plan" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(weekCard().getByText(/^649\s+zł$/)).toBeInTheDocument();
    expect(weekCard().getByRole("link", { name: "Wybieram – Tydzień" })).toHaveAttribute(
      "href",
      "/?pakiet=week&zakres=full#zamow",
    );
  });

  it("zmienia ceny i podświetloną kolumnę po wyborze zakresu", async () => {
    const user = userEvent.setup();
    render(<PricingScope />);
    await user.click(screen.getByRole("tab", { name: "Lot + nocleg" }));
    expect(screen.getByRole("tab", { name: "Lot + nocleg" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(weekCard().getByText(/^249\s+zł$/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Lot + nocleg" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("obsługuje strzałki w liście zakładek", async () => {
    const user = userEvent.setup();
    render(<PricingScope />);
    screen.getByRole("tab", { name: "Pełny plan" }).focus();
    await user.keyboard("{ArrowRight}");
    const first = screen.getByRole("tab", { name: "Lot + nocleg" });
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(first).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Pełny plan" })).toHaveFocus();
  });

  it("opisuje kreski i znaczniki w tabeli dla czytników ekranu", () => {
    render(<PricingScope />);
    const row = screen.getByRole("rowheader", { name: "Transfer z lotniska" }).closest("tr");
    if (!row) throw new Error("Brak wiersza");
    const cells = within(row).getAllByRole("cell");
    expect(cells.map((cell) => cell.textContent)).toEqual(["—nie", "tak", "tak"]);
  });
});
