import { render, screen } from "@testing-library/react";
import { ReviewCards } from "@/components/site/review-cards";
import type { Review } from "@/content/reviews";

describe("ReviewCards", () => {
  it("nic nie renderuje bez opinii", () => {
    const { container } = render(<ReviewCards reviews={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("pokazuje imię z inicjałem, kierunek, datę i źródło", () => {
    const review: Review = {
      firstName: "Anna",
      lastNameInitial: "K",
      destination: "Madera",
      date: "2026-10-15",
      text: "Treść opinii.",
      source: "Google",
    };
    render(<ReviewCards reviews={[review]} />);
    expect(screen.getByRole("heading", { level: 2, name: "Opinie klientów" })).toBeInTheDocument();
    expect(screen.getByText("Anna K.", { exact: false })).toBeInTheDocument();
    expect(screen.getByText(/Madera · październik 2026 · źródło: Google/)).toBeInTheDocument();
  });
});
