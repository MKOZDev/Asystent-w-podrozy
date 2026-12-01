import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slideshow } from "@/components/site/slideshow";
import type { Slide } from "@/content/home";

const slides: readonly Slide[] = [
  { id: "a", src: "/img/a.jpg", place: "Positano, Włochy", alt: "Domy Positano nad morzem" },
  { id: "b", src: "/img/b.jpg", place: "Rzym, Włochy", alt: "Skutery na rzymskiej uliczce" },
  { id: "c", src: "/img/c.jpg", place: "Toskania, Włochy", alt: "Droga wśród wzgórz Toskanii" },
];

const pauseAnimations = vi.fn();
const unpauseAnimations = vi.fn();

function mockReducedMotion(matches: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: query.includes("reduce") ? matches : false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList,
  );
}

beforeEach(() => {
  Object.assign(SVGSVGElement.prototype, { pauseAnimations, unpauseAnimations });
  mockReducedMotion(false);
});

afterEach(() => {
  vi.restoreAllMocks();
  pauseAnimations.mockClear();
  unpauseAnimations.mockClear();
});

function renderHero() {
  return render(<Slideshow slides={slides} variant="hero" label="Pokaz zdjęć" preloadFirst />);
}

describe("Slideshow", () => {
  it("ma grupę sterowania z etykietą, licznikiem i przyciskami zdjęć", () => {
    renderHero();
    const group = screen.getByRole("group", { name: "Pokaz zdjęć" });
    expect(within(group).getByText("Positano, Włochy")).toBeInTheDocument();
    expect(within(group).getByText("01 / 03")).toBeInTheDocument();
    expect(
      within(group).getByRole("button", { name: "Positano, Włochy – zdjęcie 1 z 3" }),
    ).toHaveAttribute("aria-current", "true");
  });

  it("przechodzi do kolejnego zdjęcia po zakończeniu odliczania", () => {
    renderHero();
    fireEvent.animationEnd(screen.getByTestId("slideshow-timer"));
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Skutery na rzymskiej uliczce" })).not.toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByAltText("Domy Positano nad morzem")).toHaveAttribute("aria-hidden", "true");
  });

  it("wraca do pierwszego zdjęcia po ostatnim", () => {
    renderHero();
    fireEvent.animationEnd(screen.getByTestId("slideshow-timer"));
    fireEvent.animationEnd(screen.getByTestId("slideshow-timer"));
    expect(screen.getByText("03 / 03")).toBeInTheDocument();
    fireEvent.animationEnd(screen.getByTestId("slideshow-timer"));
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
  });

  it("pozwala wybrać zdjęcie", async () => {
    const user = userEvent.setup();
    renderHero();
    const third = screen.getByRole("button", { name: "Toskania, Włochy – zdjęcie 3 z 3" });
    await user.click(third);
    expect(third).toHaveAttribute("aria-current", "true");
    expect(screen.getByText("03 / 03")).toBeInTheDocument();
  });

  it("pauza zatrzymuje odliczanie, Ken Burns i animację trasy", async () => {
    const user = userEvent.setup();
    renderHero();
    await user.click(screen.getByRole("button", { name: "Zatrzymaj film" }));
    expect(screen.getByRole("button", { name: "Odtwórz film" })).toBeInTheDocument();
    expect(screen.getByTestId("slideshow-timer")).toHaveClass("[animation-play-state:paused]");
    expect(pauseAnimations).toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Odtwórz film" }));
    expect(screen.getByTestId("slideshow-timer")).toHaveClass("[animation-play-state:running]");
    expect(unpauseAnimations).toHaveBeenCalled();
  });

  it("przy prefers-reduced-motion startuje zatrzymany i bez Ken Burns", () => {
    mockReducedMotion(true);
    renderHero();
    expect(screen.getByRole("button", { name: "Odtwórz film" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Domy Positano nad morzem" })).not.toHaveClass(
      "animate-ken-burns",
    );
  });

  it("w CTA ma własne sterowanie i dłuższe odliczanie", () => {
    render(<Slideshow slides={slides} variant="cta" label="Pokaz zdjęć CTA" />);
    expect(screen.getByRole("group", { name: "Pokaz zdjęć CTA" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Zatrzymaj film" })).toBeInTheDocument();
    expect(screen.getByTestId("slideshow-timer")).toHaveClass(
      "animate-[progress_7s_linear_forwards]",
    );
  });
});
