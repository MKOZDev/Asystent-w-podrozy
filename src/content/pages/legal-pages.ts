import type { LegalPage } from "@/content/pages/types";

export const legalPlaceholder = "[Treść do uzupełnienia]";

export const legalPages: readonly LegalPage[] = [
  {
    slug: "regulamin",
    path: "/regulamin",
    title: "Regulamin | Asystent w Podróży",
    description:
      "Regulamin usługi Asystent w Podróży: zakres planu podróży, zamówienie i płatność online, realizacja w 24 h, poprawki, odstąpienie od umowy i reklamacje.",
    h1: "Regulamin",
    updatedAt: "[data]",
    sections: [
      "§1. Postanowienia ogólne",
      "§2. Zakres usługi",
      "§3. Zamówienie i płatność",
      "§4. Realizacja i poprawki",
      "§5. Odstąpienie od umowy",
      "§6. Reklamacje",
    ],
  },
  {
    slug: "polityka-prywatnosci",
    path: "/polityka-prywatnosci",
    title: "Polityka prywatności | Asystent w Podróży",
    description:
      "Polityka prywatności Asystent w Podróży: kto jest administratorem danych, w jakim celu je przetwarzam, jak długo przechowuję i jakie masz prawa.",
    h1: "Polityka prywatności",
    updatedAt: "[data]",
    sections: [
      "Administrator danych",
      "Zakres i cel przetwarzania",
      "Okres przechowywania danych",
      "Twoje prawa",
      "Kontakt w sprawie danych",
    ],
  },
  {
    slug: "polityka-cookies",
    path: "/polityka-cookies",
    title: "Polityka cookies | Asystent w Podróży",
    description:
      "Polityka cookies Asystent w Podróży: czym są pliki cookies, jakich używam (niezbędne, analityczne, marketingowe) i jak w każdej chwili zmienić zgodę.",
    h1: "Polityka cookies",
    updatedAt: "[data]",
    sections: ["Czym są pliki cookies", "Jakich cookies używam", "Jak zmienić zgodę"],
  },
];
