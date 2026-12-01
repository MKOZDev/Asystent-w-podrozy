import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import { HomeFaq } from "@/components/site/home-faq";
import { homeFaq } from "@/content/home";

vi.mock("next/link", () => ({
  default: ({ href, ...props }: ComponentProps<"a"> & { href: string }) => (
    <a href={href} {...props} />
  ),
}));

describe("HomeFaq", () => {
  it("renderuje pytania jako akordeon z otwartym pierwszym pytaniem", () => {
    const { container } = render(<HomeFaq />);
    const items = Array.from(container.querySelectorAll("details"));
    expect(items).toHaveLength(homeFaq.length);
    expect(items.map((item) => item.open)).toEqual([true, false, false, false, false]);
    expect(items.every((item) => item.getAttribute("name") === "faq")).toBe(true);
    expect(
      screen.getByRole("heading", { level: 2, name: "Pytania o plan podróży na zamówienie" }),
    ).toBeInTheDocument();
  });
});
