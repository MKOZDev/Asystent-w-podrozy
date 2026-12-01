import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MenuProvider } from "@/components/site/menu-context";
import { SiteHeader } from "@/components/site/site-header";

const navigation = vi.hoisted(() => ({ pathname: "/", push: vi.fn() }));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
  useRouter: () => ({ push: navigation.push }),
}));

vi.mock("next/link", () => ({
  default: ({ href, ...props }: ComponentProps<"a"> & { href: string }) => (
    <a href={href} {...props} />
  ),
}));

const CLOSE_TIMEOUT = { timeout: 2000 };
const scrollIntoView = vi.fn();

function renderHeader() {
  return render(
    <>
      <MenuProvider>
        <SiteHeader
          contactEmail="kontakt@example.com"
          social={[{ id: "instagram", label: "Instagram", href: "https://instagram.com/x" }]}
        />
      </MenuProvider>
      <main data-testid="content">
        <a href="#x">Treść</a>
        <section id="faq">FAQ</section>
      </main>
    </>,
  );
}

function getPanel() {
  const panel = document.getElementById("menu-mobilne");
  if (!panel) throw new Error("Brak panelu menu w DOM");
  return panel;
}

async function openMenu(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Otwórz menu" }));
  await waitFor(() => expect(getPanel()).toHaveAttribute("data-state", "open"));
  expect(screen.getByRole("button", { name: "Zamknij menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  const menu = screen.getByRole("navigation", { name: "Menu mobilne" });
  await waitFor(() => expect(menu.querySelector("a")).toHaveFocus());
  return menu;
}

async function expectClosed() {
  await waitFor(() => expect(getPanel()).toHaveAttribute("hidden"), CLOSE_TIMEOUT);
  expect(getPanel()).toHaveAttribute("data-state", "closed");
  expect(getPanel()).toHaveAttribute("inert");
  expect(screen.getByRole("button", { name: "Otwórz menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
}

beforeEach(() => {
  navigation.pathname = "/";
  navigation.push.mockReset();
  scrollIntoView.mockReset();
  Element.prototype.scrollIntoView = scrollIntoView;
  window.history.replaceState(null, "", "/");
});

afterEach(() => {
  document.documentElement.classList.remove("overflow-hidden");
});

describe("SiteHeader – nawigacja", () => {
  it("na stronie głównej prowadzi do kotwic sekcji", () => {
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Menu główne" });
    const hrefs = Array.from(nav.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["#jak-to-dziala", "#cennik", "#przykladowy-plan", "#faq", "#kontakt"]);
    expect(screen.getAllByRole("link", { name: "Zamów plan" })[0]).toHaveAttribute(
      "href",
      "#zamow",
    );
  });

  it("na podstronie prowadzi do sekcji strony głównej", () => {
    navigation.pathname = "/cennik";
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Menu główne" });
    const hrefs = Array.from(nav.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual([
      "/#jak-to-dziala",
      "/#cennik",
      "/#przykladowy-plan",
      "/#faq",
      "#kontakt",
    ]);
    expect(screen.getAllByRole("link", { name: "Zamów plan" })[0]).toHaveAttribute(
      "href",
      "/#zamow",
    );
  });
});

describe("SiteHeader – menu mobilne", () => {
  it("trzyma zamknięty panel w DOM jako ukryty i nieaktywny", () => {
    renderHeader();
    const toggle = screen.getByRole("button", { name: "Otwórz menu" });
    const panel = getPanel();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", panel.id);
    expect(panel).toHaveAttribute("hidden");
    expect(panel).toHaveAttribute("inert");
    expect(panel).toHaveAttribute("data-state", "closed");
    expect(screen.queryByRole("navigation", { name: "Menu mobilne" })).not.toBeInTheDocument();
  });

  it("otwiera panel z fokusem na pierwszej pozycji, blokadą strony i burgerem nad panelem", async () => {
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    expect(menu).not.toHaveAttribute("inert");
    expect(document.documentElement).toHaveClass("overflow-hidden");
    expect(screen.getByTestId("content")).toHaveAttribute("inert");
    expect(
      screen.getByRole("link", { name: "Asystent w Podróży – strona główna" }),
    ).toHaveAttribute("inert");
    expect(screen.getByRole("button", { name: "Zamknij menu" })).toHaveClass("z-40");
    expect(menu).toHaveClass("z-30");
  });

  it("pokazuje numerowane pozycje, CTA, e-mail i social media", async () => {
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    const items = within(menu).getAllByRole("listitem").slice(0, 5);
    expect(items.map((item) => item.textContent)).toEqual([
      "01Jak to działa",
      "02Cennik",
      "03Przykładowy plan",
      "04FAQ",
      "05Kontakt",
    ]);
    expect(within(menu).queryByRole("link", { name: "Opinie" })).not.toBeInTheDocument();
    expect(within(menu).getByRole("link", { name: "FAQ" })).toBeInTheDocument();
    expect(within(menu).getByRole("link", { name: "Zamów plan" })).toHaveAttribute(
      "href",
      "#zamow",
    );
    expect(within(menu).getByRole("link", { name: "kontakt@example.com" })).toHaveAttribute(
      "href",
      "mailto:kontakt@example.com",
    );
    expect(within(menu).getByRole("link", { name: /Instagram/ })).toHaveAttribute(
      "href",
      "https://instagram.com/x",
    );
  });

  it("zamyka menu klawiszem Escape, oddaje fokus i odblokowuje stronę", async () => {
    const user = userEvent.setup();
    renderHeader();
    await openMenu(user);
    await user.keyboard("{Escape}");
    expect(getPanel()).toHaveAttribute("data-state", "closing");
    expect(screen.getByRole("button", { name: "Otwórz menu" })).toHaveFocus();
    await expectClosed();
    expect(screen.getByRole("button", { name: "Otwórz menu" })).toHaveFocus();
    expect(document.documentElement).not.toHaveClass("overflow-hidden");
    expect(screen.getByTestId("content")).not.toHaveAttribute("inert");
  });

  it("zamyka menu po kliknięciu w X", async () => {
    const user = userEvent.setup();
    renderHeader();
    await openMenu(user);
    await user.click(screen.getByRole("button", { name: "Zamknij menu" }));
    await expectClosed();
  });

  it("kończy zamykanie po transitionend clip-path panelu", async () => {
    const user = userEvent.setup();
    renderHeader();
    await openMenu(user);
    await user.keyboard("{Escape}");
    fireEvent.transitionEnd(getPanel(), { propertyName: "clip-path" });
    expect(getPanel()).toHaveAttribute("hidden");
  });

  it("po kliknięciu w pozycję najpierw zamyka menu, potem przewija do sekcji", async () => {
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    await user.click(within(menu).getByRole("link", { name: "FAQ" }));
    expect(getPanel()).toHaveAttribute("data-state", "closing");
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(window.location.hash).toBe("");
    await expectClosed();
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(1));
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("faq"));
    expect(window.location.hash).toBe("#faq");
    expect(document.documentElement).not.toHaveClass("overflow-hidden");
    expect(screen.getByRole("button", { name: "Otwórz menu" })).toHaveFocus();
  });

  it("na podstronie nawiguje routerem dopiero po zamknięciu", async () => {
    navigation.pathname = "/cennik";
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    await user.click(within(menu).getByRole("link", { name: "Cennik" }));
    expect(navigation.push).not.toHaveBeenCalled();
    await expectClosed();
    await waitFor(() => expect(navigation.push).toHaveBeenCalledWith("/#cennik"));
  });

  it("ponowne otwarcie w trakcie zamykania anuluje przewinięcie", async () => {
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    await user.click(within(menu).getByRole("link", { name: "FAQ" }));
    await user.click(screen.getByRole("button", { name: "Otwórz menu" }));
    expect(getPanel()).toHaveAttribute("data-state", "open");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    expect(getPanel()).not.toHaveAttribute("hidden");
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("utrzymuje fokus między burgerem a panelem", async () => {
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    const toggle = screen.getByRole("button", { name: "Zamknij menu" });
    const last = within(menu).getByRole("link", { name: /Instagram/ });
    last.focus();
    await user.tab();
    expect(toggle).toHaveFocus();
    await user.tab({ shift: true });
    expect(last).toHaveFocus();
  });
});
