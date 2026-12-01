import type { PageLink } from "@/content/pages/types";

export const notFoundContent = {
  title: "Nie ma takiej strony (404) | Asystent w Podróży",
  description:
    "Ta strona nie istnieje albo zmieniła adres. Sprawdź cennik, przykładowy plan lub kierunki i zamów indywidualny plan podróży w 24 h.",
  code: "404",
  h1: "Nie ma takiej strony",
  text: "Ta strona nie istnieje albo zmieniła adres. Sprawdź, czy link jest poprawny, albo zacznij od jednej z tych stron.",
  links: [
    { label: "Cennik", href: "/cennik" },
    { label: "Jak to działa", href: "/jak-to-dziala" },
    { label: "Przykładowy plan", href: "/przykladowy-plan" },
    { label: "Kierunki", href: "/kierunki" },
    { label: "FAQ", href: "/faq" },
  ] satisfies readonly PageLink[],
  homeLabel: "Wróć na stronę główną",
};
