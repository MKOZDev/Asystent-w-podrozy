import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SiteFooter } from "@/components/site/site-footer";
import { footerColumns } from "@/content/navigation";
import { siteConfig } from "@/lib/site";

describe("SiteFooter", () => {
  it("ma nawigację z etykietą dla każdej grupy i nagłówki h2", () => {
    render(<SiteFooter />);
    for (const column of footerColumns) {
      const nav = screen.getByRole("navigation", { name: column.title });
      expect(within(nav).getByRole("heading", { level: 2 })).toHaveTextContent(column.title);
      expect(
        within(nav)
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual(column.links.map((link) => link.href));
    }
  });

  it("scala kontakt z marką i przenosi dane firmy do dolnego paska", () => {
    render(<SiteFooter />);
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: siteConfig.contact.email })).toHaveAttribute(
      "href",
      `mailto:${siteConfig.contact.email}`,
    );
    expect(within(footer).queryByText("Kontakt")).not.toBeInTheDocument();
    expect(within(footer).queryByText("Dane firmy")).not.toBeInTheDocument();
    expect(footer).toHaveTextContent(`NIP ${siteConfig.company.nip}`);
    expect(footer).toHaveTextContent(siteConfig.company.address);
    expect(footer).toHaveTextContent("Sprzedawca zwolniony z VAT");
  });

  it("kierunki i usługi są w 2 podkolumnach", () => {
    render(<SiteFooter />);
    for (const name of ["Usługi", "Kierunki"]) {
      const nav = screen.getByRole("navigation", { name });
      expect(within(nav).getByRole("list")).toHaveClass("columns-2");
    }
  });

  it("akordeony na mobile są domyślnie zwinięte i rozwijają się przyciskiem", async () => {
    const user = userEvent.setup();
    render(<SiteFooter />);
    const toggles = screen.getAllByRole("button");
    expect(toggles.map((button) => button.textContent)).toEqual([
      "Usługi",
      "Kierunki",
      "Rodzaje wyjazdów",
    ]);
    const toggle = screen.getByRole("button", { name: "Kierunki" });
    const panel = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(panel).not.toHaveAttribute("data-open");

    toggle.focus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(panel).toHaveAttribute("data-open");

    await user.keyboard(" ");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("Informacje nie są akordeonem", () => {
    render(<SiteFooter />);
    const nav = screen.getByRole("navigation", { name: "Informacje" });
    expect(within(nav).queryByRole("button")).not.toBeInTheDocument();
  });

  it("nie pokazuje social media bez ustawionych adresów", () => {
    render(<SiteFooter />);
    expect(screen.queryByRole("list", { name: "Social media" })).toBeNull();
  });
});
