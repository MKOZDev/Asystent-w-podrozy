export type NavLink = { label: string; href: string };

export type SectionLink = { label: string; section: string; onEveryPage?: boolean };

export const mainNav: readonly SectionLink[] = [
  { label: "Jak to działa", section: "jak-to-dziala" },
  { label: "Cennik", section: "cennik" },
  { label: "Przykładowy plan", section: "przykladowy-plan" },
  { label: "Opinie", section: "opinie" },
  { label: "FAQ", section: "faq" },
  { label: "Kontakt", section: "kontakt", onEveryPage: true },
];

export const orderLink: SectionLink = { label: "Zamów plan", section: "zamow" };

export function sectionHref(link: SectionLink, pathname: string): string {
  return pathname === "/" || link.onEveryPage ? `#${link.section}` : `/#${link.section}`;
}

export const footerColumns: readonly { title: string; links: readonly NavLink[] }[] = [
  {
    title: "Usługi",
    links: [
      { label: "Cennik", href: "/cennik" },
      { label: "Jak to działa", href: "/jak-to-dziala" },
      { label: "Pakiety", href: "/pakiety" },
      { label: "Przykładowy plan", href: "/przykladowy-plan" },
      { label: "Podróż poślubna", href: "/podroz-poslubna" },
      { label: "Vouchery", href: "/vouchery" },
      { label: "Wyjazd firmowy", href: "/wyjazd-firmowy" },
      { label: "O mnie", href: "/o-mnie" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Kierunki",
    links: [
      { label: "Włochy", href: "/kierunki/wlochy" },
      { label: "Hiszpania", href: "/kierunki/hiszpania" },
      { label: "Portugalia", href: "/kierunki/portugalia" },
      { label: "Madera", href: "/kierunki/madera" },
      { label: "Grecja", href: "/kierunki/grecja" },
      { label: "Chorwacja", href: "/kierunki/chorwacja" },
      { label: "Wyspy Kanaryjskie", href: "/kierunki/wyspy-kanaryjskie" },
      { label: "Islandia", href: "/kierunki/islandia" },
      { label: "Japonia", href: "/kierunki/japonia" },
      { label: "Tajlandia", href: "/kierunki/tajlandia" },
      { label: "Bali", href: "/kierunki/bali" },
      { label: "Malediwy", href: "/kierunki/malediwy" },
      { label: "Mauritius", href: "/kierunki/mauritius" },
    ],
  },
  {
    title: "Rodzaje wyjazdów",
    links: [
      { label: "Podróż z dziećmi", href: "/rodzaje/podroz-z-dziecmi" },
      { label: "Roadtrip", href: "/rodzaje/roadtrip" },
      { label: "Podróż solo", href: "/rodzaje/podroz-solo" },
      { label: "Długi weekend", href: "/rodzaje/dlugi-weekend" },
      { label: "Tani wyjazd", href: "/rodzaje/tani-wyjazd" },
    ],
  },
  {
    title: "Informacje",
    links: [
      { label: "Regulamin", href: "/regulamin" },
      { label: "Polityka prywatności", href: "/polityka-prywatnosci" },
      { label: "Cookies", href: "/polityka-cookies" },
    ],
  },
];
