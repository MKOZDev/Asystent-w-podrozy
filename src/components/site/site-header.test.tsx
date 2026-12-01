import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MenuProvider } from "@/components/site/menu-context";
import { SiteHeader } from "@/components/site/site-header";

const navigation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({ usePathname: () => navigation.pathname }));

vi.mock("next/link", () => ({
  default: ({ href, ...props }: ComponentProps<"a"> & { href: string }) => (
    <a href={href} {...props} />
  ),
}));

function renderHeader() {
  return render(
    <>
      <MenuProvider>
        <SiteHeader />
      </MenuProvider>
      <main data-testid="content">
        <a href="#x">Treść</a>
      </main>
    </>,
  );
}

async function openMenu(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Otwórz menu" }));
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "Zamknij menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    ),
  );
  const menu = screen.getByRole("navigation", { name: "Menu mobilne" });
  await waitFor(() => expect(menu.querySelector("a")).toHaveFocus());
  return menu;
}

async function expectClosed() {
  await waitFor(() =>
    expect(screen.queryByRole("navigation", { name: "Menu mobilne" })).not.toBeInTheDocument(),
  );
  expect(screen.getByRole("button", { name: "Otwórz menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
}

beforeEach(() => {
  navigation.pathname = "/";
});

describe("SiteHeader – nawigacja", () => {
  it("na stronie głównej prowadzi do kotwic sekcji", () => {
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Menu główne" });
    const hrefs = Array.from(nav.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual([
      "#jak-to-dziala",
      "#cennik",
      "#przykladowy-plan",
      "#opinie",
      "#faq",
      "#kontakt",
    ]);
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
      "/#opinie",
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
  it("otwiera panel z aria-expanded, aria-controls i fokusem na pierwszym linku", async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole("button", { name: "Otwórz menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Menu mobilne" })).not.toBeInTheDocument();

    const menu = await openMenu(user);
    expect(menu).toHaveAttribute("id", toggle.getAttribute("aria-controls"));
    expect(menu.querySelector("a")).toHaveFocus();
    expect(document.documentElement).toHaveClass("overflow-hidden");
    expect(screen.getByTestId("content")).toHaveAttribute("inert");
  });

  it("zamyka menu klawiszem Escape, oddaje fokus i odblokowuje stronę", async () => {
    const user = userEvent.setup();
    renderHeader();
    await openMenu(user);
    await user.keyboard("{Escape}");
    await expectClosed();
    expect(screen.getByRole("button", { name: "Otwórz menu" })).toHaveFocus();
    expect(document.documentElement).not.toHaveClass("overflow-hidden");
    expect(screen.getByTestId("content")).not.toHaveAttribute("inert");
  });

  it("zamyka menu po kliknięciu w link", async () => {
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    const link = Array.from(menu.querySelectorAll("a")).find((a) => a.textContent === "FAQ");
    expect(link).toBeDefined();
    if (link) await user.click(link);
    await expectClosed();
  });

  it("zamyka menu po kliknięciu w tło", async () => {
    const user = userEvent.setup();
    renderHeader();
    await openMenu(user);
    await user.click(screen.getByTestId("menu-backdrop"));
    await expectClosed();
  });

  it("utrzymuje fokus w headerze i menu", async () => {
    const user = userEvent.setup();
    renderHeader();
    const menu = await openMenu(user);
    const links = Array.from(menu.querySelectorAll("a"));
    links.at(-1)?.focus();
    await user.tab();
    expect(screen.getByRole("link", { name: "Asystent w Podróży – strona główna" })).toHaveFocus();
    await user.tab({ shift: true });
    expect(links.at(-1)).toHaveFocus();
  });
});
