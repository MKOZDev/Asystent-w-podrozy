import type { ContentPage } from "@/content/pages/types";

export const packagePages: readonly ContentPage[] = [
  {
    slug: "city-break",
    path: "/pakiety/city-break",
    title: "Plan city breaku do 4 dni – od 149 zł | Asystent w Podróży",
    description:
      "Plan city breaku na 2–4 dni: loty, nocleg w dobrej lokalizacji i plan zwiedzania z linkami. PDF w 24 h, od 149 zł za cały wyjazd. Zamów w 5 minut.",
    keyphrase: "plan city breaku",
    keyphrases: ["city break plan zwiedzania", "plan weekendu w mieście"],
    h1: "Plan city breaku – do 4 dni",
    lead: "Plan city breaku przygotowuję dla wyjazdów do 4 dni: od samego lotu z noclegiem po rozpisany każdy dzień. Kosztuje od 149 do 349 zł za cały wyjazd, a PDF dostajesz w ciągu 24 godzin.",
    breadcrumbLabel: "City break",
    breadcrumbs: [
      {
        label: "Pakiety",
        href: "/pakiety",
      },
    ],
    cta: {
      label: "Zamów plan city breaku",
      href: "/?pakiet=city&zakres=full#zamow",
    },
    image: {
      src: "/img/page-italy-venice-rialto.jpg",
      alt: "Most Rialto nad Canal Grande w Wenecji w słońcu – przykład kierunku na city break",
    },
    blocks: [
      {
        heading: "Dla kogo jest ten pakiet",
        paragraphs: [
          "Dla par, przyjaciół i osób podróżujących solo, które mają 2–4 dni i nie chcą spędzić połowy z nich na szukaniu, gdzie zjeść i jak dojechać. Sprawdza się też, gdy lecisz tanimi liniami i godziny lotów ustawiają cały wyjazd.",
        ],
      },
      {
        heading: "Co zawiera każdy zakres",
        table: {
          head: ["Zakres", "Cena", "Co dostajesz"],
          rows: [
            [
              "Lot + nocleg",
              "149 zł",
              "2–3 połączenia z cenami orientacyjnymi i linkami, 2–3 noclegi z uzasadnieniem lokalizacji",
            ],
            [
              "Lot + nocleg + propozycje",
              "249 zł",
              "To co wyżej oraz transfer z lotniska, transport lokalny, lista atrakcji i restauracji",
            ],
            [
              "Pełny plan dzień po dniu",
              "349 zł",
              "Harmonogram każdego dnia z czasami przejazdów, linkami do map i biletów, budżet dzienny",
            ],
          ],
        },
      },
      {
        heading: "Czego nie zawiera",
        bullets: [
          "Rezerwacji – rezerwujesz sam przez linki z planu.",
          "Gwarancji cen – podaję ceny orientacyjne z dnia przygotowania planu.",
          "Opieki na miejscu – odpowiadam mailowo, nie jestem pilotem wycieczek.",
        ],
      },
      {
        heading: "Czas realizacji",
        paragraphs: [
          "Plan wysyłam w ciągu 24 godzin od płatności i kompletnego formularza. Przy city breaku warto zamówić plan 4–8 tygodni przed wyjazdem – wtedy jest jeszcze wybór lotów w dobrych godzinach.",
        ],
      },
      {
        heading: "Przykład: Lizbona, 4 dni",
        paragraphs: [
          "Przylot w piątek rano, nocleg w Chiado – 5 minut do metra i blisko punktów widokowych. Piątek: Baixa i Alfama pieszo. Sobota: Belém tramwajem 15E, z biletami do klasztoru na otwarcie. Niedziela: Sintra pociągiem z Rossio, pałac Pena z wejściem o wyznaczonej godzinie. Poniedziałek: spacer po LX Factory i lot powrotny po południu.",
        ],
        links: [
          {
            label: "Zobacz przykładowy plan PDF",
            href: "/przykladowy-plan",
          },
          {
            label: "Długi weekend – gdzie jechać",
            href: "/rodzaje/dlugi-weekend",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Czy 2 dni to też city break?",
        answer: "Tak. Pakiet obejmuje wyjazdy do 4 dni, więc cena jest ta sama dla 2, 3 i 4 dni.",
      },
      {
        question: "Czy zaplanujesz dwa miasta w 4 dni?",
        answer:
          "Tak, jeśli dojazd między nimi jest krótki, na przykład Wiedeń i Bratysława. W formularzu wpisz oba miasta.",
      },
      {
        question: "Czy plan zadziała w telefonie?",
        answer:
          "Tak. PDF otworzysz w telefonie także offline, a linki zadziałają, gdy będziesz mieć internet.",
      },
    ],
    related: [
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Plan wyjazdu na tydzień",
        href: "/pakiety/tydzien",
      },
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
  },
  {
    slug: "tydzien",
    path: "/pakiety/tydzien",
    title: "Plan wyjazdu na tydzień – od 249 zł | Asystent w Podróży",
    description:
      "Plan wyjazdu na tydzień (5–8 dni): loty, noclegi, propozycje lub pełny plan dzień po dniu. PDF z linkami w 24 h, od 249 zł za cały wyjazd. Zamów teraz.",
    keyphrase: "plan wyjazdu na tydzień",
    keyphrases: ["plan wakacji na tydzień", "plan urlopu 7 dni"],
    h1: "Plan wyjazdu na tydzień – 5 do 8 dni",
    lead: "Plan wyjazdu na tydzień obejmuje urlopy od 5 do 8 dni, w jednym lub dwóch miejscach. Kosztuje od 249 do 649 zł za cały wyjazd do 4 osób, a PDF dostajesz w ciągu 24 godzin.",
    breadcrumbLabel: "Tydzień",
    breadcrumbs: [
      {
        label: "Pakiety",
        href: "/pakiety",
      },
    ],
    cta: {
      label: "Zamów plan na tydzień",
      href: "/?pakiet=week&zakres=full#zamow",
    },
    image: {
      src: "/img/page-italy-manarola.jpg",
      alt: "Kolorowe domy Manaroli na skale nad morzem w Cinque Terre – przykład tygodniowego wyjazdu",
    },
    blocks: [
      {
        heading: "Dla kogo jest ten pakiet",
        paragraphs: [
          "To najczęściej wybierany pakiet. Pasuje do urlopu na plaży z kilkoma wycieczkami, tygodnia w jednym regionie albo połączenia miasta z wybrzeżem, na przykład Lizbona i Algarve czy Neapol i wybrzeże Amalfi.",
        ],
      },
      {
        heading: "Co zawiera każdy zakres",
        table: {
          head: ["Zakres", "Cena", "Co dostajesz"],
          rows: [
            [
              "Lot + nocleg",
              "249 zł",
              "Połączenia z cenami orientacyjnymi i linkami, 2–3 noclegi w każdej bazie, z wyżywieniem lub bez",
            ],
            [
              "Lot + nocleg + propozycje",
              "449 zł",
              "To co wyżej oraz transfery, wynajem auta, lista atrakcji, plaż i restauracji",
            ],
            [
              "Pełny plan dzień po dniu",
              "649 zł",
              "Harmonogram każdego dnia z czasami przejazdów, mapami, biletami i budżetem dziennym",
            ],
          ],
        },
      },
      {
        heading: "Czego nie zawiera",
        bullets: [
          "Rezerwacji i płatności za loty, noclegi i bilety.",
          "Ubezpieczenia podróżnego – w checkliście przypominam, co warto sprawdzić.",
          "Gwarancji, że ceny z planu nie zmienią się do dnia rezerwacji.",
        ],
      },
      {
        heading: "Czas realizacji",
        paragraphs: [
          "Plan wysyłam w ciągu 24 godzin od płatności i kompletnego formularza. Na wyjazd w lipcu lub sierpniu najlepiej zamówić plan 2–4 miesiące wcześniej.",
        ],
      },
      {
        heading: "Przykład: Lizbona i Algarve, 7 dni",
        paragraphs: [
          "Trzy noce w Lizbonie z jednodniowym wyjazdem do Sintry, pociąg do Lagos i cztery noce na wybrzeżu. Auto wynajmowane dopiero w Algarve, na trzy dni zamiast siedmiu. Powrót z Faro, żeby nie wracać przez cały kraj ostatniego dnia.",
        ],
        links: [
          {
            label: "Zobacz ten plan jako przykładowy PDF",
            href: "/przykladowy-plan",
          },
          {
            label: "Portugalia – plan podróży",
            href: "/kierunki/portugalia",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Czy zaplanujesz dwie bazy noclegowe?",
        answer:
          "Tak. W tygodniowym pakiecie mogę zaplanować dwa miejsca noclegowe i przejazd między nimi.",
      },
      {
        question: "Czy pomożesz wybrać kierunek?",
        answer:
          "Tak. Zaznacz w formularzu „Nie wiem – zaproponuj mi” i opisz, czego szukasz. Proponuję kierunki pasujące do terminu i budżetu.",
      },
      {
        question: "Co, jeśli wyjazd trwa 9 dni?",
        answer:
          "Wtedy wybierz pakiet Dłuższa podróż (9–14 dni). Różnica wynika z liczby dni do rozpisania.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Plan city breaku",
        href: "/pakiety/city-break",
      },
      {
        label: "Plan podróży na 2 tygodnie",
        href: "/pakiety/2-tygodnie",
      },
    ],
  },
  {
    slug: "2-tygodnie",
    path: "/pakiety/2-tygodnie",
    title: "Plan podróży na 2 tygodnie – od 349 zł | Asystent w Podróży",
    description:
      "Plan podróży na 2 tygodnie (9–14 dni): trasa przez kilka miejsc, noclegi, przejazdy i plan dnia. PDF z linkami w 24 h, od 349 zł za cały wyjazd.",
    keyphrase: "plan podróży na 2 tygodnie",
    keyphrases: ["plan podróży 14 dni", "objazdówka na własną rękę plan"],
    h1: "Plan podróży na 2 tygodnie – 9 do 14 dni",
    lead: "Plan podróży na 2 tygodnie przygotowuję dla wyjazdów od 9 do 14 dni: objazdów regionu, kilku baz noclegowych albo podróży z dłuższymi przejazdami. Cena od 349 do 990 zł za cały wyjazd, PDF w ciągu 24 godzin.",
    breadcrumbLabel: "2 tygodnie",
    breadcrumbs: [
      {
        label: "Pakiety",
        href: "/pakiety",
      },
    ],
    cta: {
      label: "Zamów plan na 2 tygodnie",
      href: "/?pakiet=long&zakres=full#zamow",
    },
    image: {
      src: "/img/page-italy-tuscany-road.jpg",
      alt: "Droga z cyprysami wśród wzgórz Toskanii o zachodzie słońca – przykład dłuższej podróży z kilkoma bazami",
    },
    blocks: [
      {
        heading: "Dla kogo jest ten pakiet",
        paragraphs: [
          "Dla osób, które chcą zobaczyć więcej niż jedno miejsce: Andaluzję z Madrytem, Japonię od Tokio po Hiroszimę, Tajlandię z Bangkokiem i wyspami. Przy takich trasach najwięcej czasu zabiera mi ułożenie kolejności miejsc, żeby nie wracać po własnych śladach.",
        ],
      },
      {
        heading: "Co zawiera każdy zakres",
        table: {
          head: ["Zakres", "Cena", "Co dostajesz"],
          rows: [
            [
              "Lot + nocleg",
              "349 zł",
              "Loty z cenami orientacyjnymi i linkami, noclegi w każdej bazie z uzasadnieniem lokalizacji",
            ],
            [
              "Lot + nocleg + propozycje",
              "690 zł",
              "To co wyżej oraz przejazdy między bazami, transport lokalny, atrakcje i restauracje",
            ],
            [
              "Pełny plan dzień po dniu",
              "990 zł",
              "Harmonogram każdego dnia, czasy przejazdów, mapy, bilety, budżet dzienny, wsparcie w trakcie",
            ],
          ],
        },
      },
      {
        heading: "Czego nie zawiera",
        bullets: [
          "Rezerwacji – wszystko rezerwujesz sam.",
          "Załatwiania wiz – podaję, gdzie sprawdzić aktualne wymagania.",
          "Opieki pilota na miejscu.",
        ],
      },
      {
        heading: "Czas realizacji",
        paragraphs: [
          "Plan wysyłam w ciągu 24 godzin od płatności i kompletnego formularza. Przy dalekich kierunkach dobrze zamówić plan 3–6 miesięcy przed wyjazdem, żeby zdążyć z lotami i ewentualną wizą.",
        ],
      },
      {
        heading: "Przykład: Japonia, 12 dni",
        paragraphs: [
          "Tokio 4 noce, Hakone 1 noc z widokiem na Fuji przy dobrej pogodzie, Kioto 4 noce z wycieczką do Nary, Osaka 2 noce i wylot z Kansai. W planie liczę, czy bilet kolejowy na całą trasę się opłaca, czy lepiej kupić pojedyncze przejazdy.",
        ],
        links: [
          {
            label: "Japonia – plan podróży",
            href: "/kierunki/japonia",
          },
          {
            label: "Roadtrip – plan trasy",
            href: "/rodzaje/roadtrip",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Ile baz noclegowych zaplanujesz?",
        answer:
          "Tyle, ile wymaga trasa. Zwykle są to 2–4 miejsca. Przy częstszych zmianach hotelu piszę, ile czasu zajmą przejazdy.",
      },
      {
        question: "Czy zaplanujesz trasę autem?",
        answer: "Tak. Przy roadtripie liczę odległości, czas jazdy i miejsca na postoje.",
      },
      {
        question: "Czy pomożesz przy wizie?",
        answer: "Podaję, gdzie sprawdzić aktualne wymagania wjazdowe. Wniosek wizowy składasz sam.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Plan wyjazdu na tydzień",
        href: "/pakiety/tydzien",
      },
      {
        label: "Podróż poślubna",
        href: "/podroz-poslubna",
      },
    ],
  },
  {
    slug: "sprawdzenie-planu",
    path: "/pakiety/sprawdzenie-planu",
    title: "Sprawdzenie planu podróży – 79 zł | Asystent w Podróży",
    description:
      "Sprawdzenie planu podróży za 79 zł: weryfikuję trasę, przejazdy, godziny otwarcia i noclegi. Lista poprawek w 24 h. Wyślij swój plan i śpij spokojnie.",
    keyphrase: "sprawdzenie planu podróży",
    keyphrases: ["weryfikacja planu podróży", "konsultacja planu wyjazdu"],
    h1: "Sprawdzenie planu podróży za 79 zł",
    lead: "Sprawdzenie planu podróży to pakiet dla osób, które zaplanowały wyjazd same i chcą, żeby ktoś to przejrzał przed rezerwacją. Za 79 zł sprawdzam trasę, czasy przejazdów i noclegi, a w ciągu 24 godzin odsyłam listę poprawek.",
    breadcrumbLabel: "Sprawdzenie planu",
    breadcrumbs: [
      {
        label: "Pakiety",
        href: "/pakiety",
      },
    ],
    cta: {
      label: "Zamów sprawdzenie planu",
      href: "/?pakiet=check#zamow",
    },
    image: {
      src: "/img/colosseum.jpg",
      alt: "Koloseum w Rzymie – przykład miejsca, które warto sprawdzić w planie",
    },
    blocks: [
      {
        heading: "Co sprawdzam",
        bullets: [
          "Czy kolejność miejsc ma sens i nie wracasz po własnych śladach.",
          "Czasy przejazdów – realne, a nie z idealnych warunków.",
          "Godziny otwarcia i dni zamknięcia atrakcji w Twoim terminie.",
          "Lokalizację noclegów względem planu dnia i transportu.",
          "Godziny lotów – czy pierwszy i ostatni dzień nie są stracone.",
        ],
      },
      {
        heading: "Co dostajesz",
        paragraphs: [
          "Listę konkretnych poprawek z uzasadnieniem i propozycjami zamienników z linkami. Nie przepisuję całego planu od nowa – jeśli trzeba go mocno przebudować, napiszę o tym i zaproponuję pakiet z planem.",
        ],
      },
      {
        heading: "Czego nie zawiera",
        bullets: ["Przygotowania planu od zera.", "Rezerwacji.", "Wsparcia w trakcie wyjazdu."],
      },
      {
        heading: "Jak przesłać plan",
        paragraphs: [
          "W formularzu wybierz pakiet Sprawdzenie Twojego planu. Plan wyślij w odpowiedzi na mail z potwierdzeniem – może to być dokument, arkusz, lista w notatkach albo zrzuty ekranu. Możesz też wkleić link do dokumentu online z dostępem do odczytu. Listę poprawek odsyłam w ciągu 24 godzin w dni robocze od otrzymania planu.",
        ],
      },
      {
        heading: "Przykład poprawki",
        paragraphs: [
          "Plan: Rzym, 4 dni, Muzea Watykańskie w niedzielę po południu. Poprawka: w większość niedziel muzea są zamknięte – przenoszę je na sobotę rano i podaję link do biletów z godziną wejścia.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy sprawdzisz plan z biura podróży?",
        answer:
          "Tak, jeśli to program z wolnym czasem do zaplanowania. Pakietów biur nie oceniam pod kątem ceny.",
      },
      {
        question: "Ile trwa sprawdzenie?",
        answer: "Listę poprawek wysyłam w ciągu 24 godzin od otrzymania planu.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Pakiety z pełnym planem",
        href: "/pakiety",
      },
    ],
  },
];
