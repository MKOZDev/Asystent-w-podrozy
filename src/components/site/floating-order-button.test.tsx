import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FloatingOrderButton } from "@/components/site/floating-order-button";
import { MenuProvider, useMenu } from "@/components/site/menu-context";

const navigation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({ usePathname: () => navigation.pathname }));

vi.mock("next/link", () => ({
  default: ({ href, ...props }: ComponentProps<"a"> & { href: string }) => (
    <a href={href} {...props} />
  ),
}));

function OpenMenuButton() {
  const { setOpen } = useMenu();
  return (
    <button type="button" onClick={() => setOpen(true)}>
      otwórz
    </button>
  );
}

function setOrderSectionRect(top: number, bottom: number) {
  const section = document.getElementById("zamow");
  if (!section) throw new Error("Brak sekcji #zamow");
  vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
    top,
    bottom,
    left: 0,
    right: 0,
    width: 0,
    height: bottom - top,
    x: 0,
    y: top,
    toJSON: () => ({}),
  });
}

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  act(() => {
    fireEvent.scroll(window);
  });
}

function renderButton() {
  return render(
    <MenuProvider>
      <section id="zamow" />
      <OpenMenuButton />
      <FloatingOrderButton />
    </MenuProvider>,
  );
}

beforeEach(() => {
  navigation.pathname = "/";
  Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("FloatingOrderButton", () => {
  it("jest ukryty na górze strony i pojawia się po przewinięciu", async () => {
    renderButton();
    setOrderSectionRect(3000, 4000);
    expect(screen.queryByTestId("floating-order-button")).not.toBeInTheDocument();

    scrollTo(800);
    const button = await screen.findByTestId("floating-order-button");
    expect(button).toHaveAttribute("href", "#zamow");
    expect(button).toHaveTextContent("Zamów plan");
  });

  it("chowa się, gdy widać sekcję zamówienia", async () => {
    renderButton();
    setOrderSectionRect(3000, 4000);
    scrollTo(800);
    await screen.findByTestId("floating-order-button");

    setOrderSectionRect(100, 900);
    scrollTo(2900);
    await waitFor(() =>
      expect(screen.queryByTestId("floating-order-button")).not.toBeInTheDocument(),
    );
  });

  it("chowa się przy otwartym menu", async () => {
    renderButton();
    setOrderSectionRect(3000, 4000);
    scrollTo(800);
    await screen.findByTestId("floating-order-button");

    fireEvent.click(screen.getByRole("button", { name: "otwórz" }));
    expect(screen.queryByTestId("floating-order-button")).not.toBeInTheDocument();
  });

  it("nie pokazuje się poza stroną główną", async () => {
    navigation.pathname = "/cennik";
    renderButton();
    setOrderSectionRect(3000, 4000);
    scrollTo(800);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.queryByTestId("floating-order-button")).not.toBeInTheDocument();
  });
});
