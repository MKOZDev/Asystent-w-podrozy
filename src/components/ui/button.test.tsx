import { render, screen } from "@testing-library/react";
import Link from "next/link";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renderuje domyślny granatowy przycisk", () => {
    render(<Button>Dalej</Button>);
    const button = screen.getByRole("button", { name: "Dalej" });
    expect(button).toHaveAttribute("data-variant", "default");
    expect(button).toHaveClass("bg-primary", "rounded-full", "min-h-12");
  });

  it("renderuje wariant CTA w rozmiarze xl", () => {
    render(
      <Button variant="cta" size="xl">
        Zamów plan
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Zamów plan" })).toHaveClass(
      "bg-cta",
      "hover:bg-cta-hover",
      "min-h-14.5",
    );
  });

  it("przekazuje style do linku przy asChild", () => {
    render(
      <Button asChild variant="outline">
        <Link href="/cennik">Zobacz cennik</Link>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Zobacz cennik" });
    expect(link).toHaveAttribute("href", "/cennik");
    expect(link).toHaveClass("border-navy-900");
  });

  it("wariant link nie dostaje paddingu ani wysokości z rozmiaru", () => {
    render(<Button variant="link">Pełny cennik w tabeli</Button>);
    const button = screen.getByRole("button", { name: "Pełny cennik w tabeli" });
    expect(button).toHaveClass("px-0", "min-h-11");
    expect(button).not.toHaveClass("px-5");
    expect(button).not.toHaveClass("min-h-12");
  });

  it("blokuje przycisk w stanie disabled", () => {
    render(
      <Button variant="cta" disabled>
        Przetwarzam płatność…
      </Button>,
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
