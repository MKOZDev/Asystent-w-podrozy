import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import { ExternalLink } from "@/components/site/external-link";
import { MoreLink } from "@/components/site/more-link";

vi.mock("next/link", () => ({
  default: ({ href, ...props }: ComponentProps<"a"> & { href: string }) => (
    <a href={href} {...props} />
  ),
}));

describe("ExternalLink", () => {
  it("otwiera w nowej karcie bezpiecznie i zapowiada to czytnikom ekranu", () => {
    render(<ExternalLink href="/przyklady/plan.pdf">Zobacz przykład</ExternalLink>);
    const link = screen.getByRole("link", {
      name: "Zobacz przykład (otwiera się w nowej karcie)",
    });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("dopisuje informację do aria-label linków z samą ikoną", () => {
    render(
      <ExternalLink href="https://www.instagram.com/x" aria-label="Instagram">
        <svg aria-hidden="true" />
      </ExternalLink>,
    );
    expect(
      screen.getByRole("link", { name: "Instagram (otwiera się w nowej karcie)" }),
    ).toBeInTheDocument();
  });
});

describe("MoreLink", () => {
  it("ma nazwę z kontekstem sekcji", () => {
    render(<MoreLink href="/przykladowy-plan" context="o przykładowym planie podróży" />);
    expect(
      screen.getByRole("link", { name: "Zobacz więcej o przykładowym planie podróży" }),
    ).toHaveAttribute("href", "/przykladowy-plan");
  });
});
