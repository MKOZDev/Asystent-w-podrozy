import type { LegalPage } from "@/content/pages/types";

export const legalPages: readonly LegalPage[] = [
  {
    slug: "regulamin",
    path: "/regulamin",
    title: "Regulamin | Asystent w Podróży",
    description:
      "Regulamin usługi Asystent w Podróży: zakres planu podróży, zamówienie i płatność online, realizacja w 24 h, poprawki, odstąpienie od umowy i reklamacje.",
    h1: "Regulamin",
  },
  {
    slug: "polityka-prywatnosci",
    path: "/polityka-prywatnosci",
    title: "Polityka prywatności | Asystent w Podróży",
    description:
      "Polityka prywatności Asystent w Podróży: kto jest administratorem danych, w jakim celu je przetwarzam, jak długo przechowuję i jakie masz prawa.",
    h1: "Polityka prywatności",
  },
  {
    slug: "polityka-cookies",
    path: "/polityka-cookies",
    title: "Polityka cookies | Asystent w Podróży",
    description:
      "Polityka cookies Asystent w Podróży: czym są pliki cookies, jakich używam (niezbędne, analityczne, marketingowe) i jak w każdej chwili zmienić zgodę.",
    h1: "Polityka cookies",
  },
];
