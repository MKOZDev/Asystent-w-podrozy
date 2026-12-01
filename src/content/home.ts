export type Slide = { id: string; src: string; place: string; alt: string; position?: string };

export const homeMeta = {
  title: "Indywidualny plan podróży w 24 h | Asystent w Podróży",
  description:
    "Indywidualny plan podróży na zamówienie: loty, noclegi, atrakcje i kosztorys w PDF z linkami. Plan w 24 h, płatność online, od 149 zł za wyjazd.",
};

export const heroSlides: readonly Slide[] = [
  {
    id: "positano",
    src: "/img/hero-italy-positano.jpg",
    place: "Positano, Włochy",
    alt: "Kolorowe domy Positano schodzące zboczem do Morza Śródziemnego na Wybrzeżu Amalfitańskim",
  },
  {
    id: "rome",
    src: "/img/hero-italy-rome-scooters.jpg",
    place: "Rzym, Włochy",
    alt: "Wąska rzymska uliczka z bluszczem na fasadach i skuterami zaparkowanymi na bruku",
  },
  {
    id: "la-digue",
    src: "/img/hero-seychelles-la-digue-beach.jpg",
    place: "La Digue, Seszele",
    alt: "Tropikalna plaża na La Digue z palmami, granitowymi głazami i przejrzystą wodą",
  },
  {
    id: "tuscany",
    src: "/img/hero-italy-tuscany-road.jpg",
    place: "Toskania, Włochy",
    alt: "Kręta droga z cyprysami wśród wzgórz Val d’Orcia w Toskanii o zachodzie słońca",
  },
  {
    id: "venice",
    src: "/img/hero-italy-venice-gondolas.jpg",
    place: "Wenecja, Włochy",
    alt: "Gondole na Canal Grande w Wenecji z bazyliką Santa Maria della Salute w tle",
  },
];

export const ctaSlides: readonly Slide[] = [
  {
    id: "baltic-sunset",
    src: "/img/cta-baltic-golden-sunset.jpg",
    place: "Zachód słońca nad Bałtykiem",
    alt: "Złote światło zachodzącego słońca odbite w wodzie przy brzegu Bałtyku",
  },
  {
    id: "costa-rica-sunset",
    src: "/img/cta-costa-rica-beach-sunset.jpg",
    place: "Uvita, Kostaryka",
    alt: "Zachód słońca nad oceanem na plaży w Uvita w Kostaryce, z sylwetkami palm",
  },
  {
    id: "rocky-coast",
    src: "/img/cta-rocky-coastline-aerial.jpg",
    place: "Skaliste wybrzeże",
    alt: "Skaliste wybrzeże z przejrzystą, turkusową wodą widziane z lotu ptaka",
  },
];

export const trustItems = [
  {
    icon: "clock",
    title: "Plan PDF w 24 godziny",
    text: "Liczę od płatności i kompletnego formularza.",
  },
  {
    icon: "card",
    title: "Płatność od razu online",
    text: "BLIK, karta, Przelewy24, Apple Pay lub Google Pay.",
  },
  {
    icon: "people",
    title: "Cena za wyjazd, nie za osobę",
    text: "Jedna cena za cały wyjazd do 4 osób.",
  },
] as const;

export const processSteps = [
  {
    id: "package",
    title: "Wybierasz pakiet",
    text: "Ceny są jawne, od 149 zł za cały wyjazd. Wybierasz długość i zakres planu.",
  },
  {
    id: "form",
    title: "Wypełniasz formularz w 3 krokach",
    text: "Kierunek i termin, Wy i Wasz styl, pakiet ze zgodami. To ok. 5 minut.",
  },
  {
    id: "pay",
    title: "Płacisz od razu na stronie",
    text: "BLIK, karta, Przelewy24, Apple Pay lub Google Pay.",
  },
  {
    id: "send",
    title: "Wysyłam plan w ciągu 24 h",
    text: "Liczę od płatności i kompletnego formularza. Jeśli czegoś brakuje, dopytam jednym mailem.",
  },
  {
    id: "book",
    title: "Rezerwujesz sam z linków w PDF",
    text: "Bez marży pośrednika. Gdy coś się zmieni, piszesz do mnie – odpowiadam mailowo.",
  },
] as const;

export type ProcessStepId = (typeof processSteps)[number]["id"];

export const usualFlow = ["Formularz", "Mail", "Link do płatności", "Plan wstępny"] as const;
export const myFlow = ["Pakiet", "Formularz", "Płatność"] as const;

export const tripTypeTiles = [
  {
    name: "Wakacje",
    slug: "wakacje",
    alt: "Biała plaża z palmami nad turkusowym morzem widziana z lotu ptaka – wakacje nad morzem",
    src: "/img/trip-beach-holiday-aerial.jpg",
  },
  {
    name: "City break",
    slug: "city-break",
    alt: "Most Rialto nad Canal Grande w Wenecji w słoneczny dzień – city break",
    src: "/img/trip-city-break-venice-rialto.jpg",
  },
  {
    name: "Podróż poślubna",
    slug: "podroz-poslubna",
    alt: "Para trzymająca się za ręce na plaży na Bali, widziana od tyłu – podróż poślubna",
    src: "/img/trip-honeymoon-couple-beach.jpg",
  },
  {
    name: "Wyjazd firmowy / integracja",
    slug: "wyjazd-firmowy",
    alt: "Grupa wędrowców na górskim szlaku w Peru, w tle ośnieżone szczyty – wyjazd firmowy",
    src: "/img/trip-team-retreat-hiking.jpg",
  },
  {
    name: "Wyjazd rodzinny z dziećmi",
    slug: "rodzinny-z-dziecmi",
    alt: "Sylwetki dorosłego i dziecka idących za rękę brzegiem morza – wyjazd z dziećmi",
    src: "/img/trip-family-beach-walk.jpg",
  },
  {
    name: "Romantyczny weekend",
    slug: "romantyczny",
    alt: "Canal Grande w Wenecji – romantyczny weekend",
    src: "/img/venice.jpg",
  },
  {
    name: "Podróż solo",
    slug: "solo",
    alt: "Zatoka wśród klifów – podróż solo",
    src: "/img/cliffbay.jpg",
  },
  {
    name: "Wyjazd ze znajomymi",
    slug: "ze-znajomymi",
    alt: "Kamper na nadmorskiej drodze u stóp gór – roadtrip ze znajomymi",
    src: "/img/trip-friends-roadtrip-coast.jpg",
  },
] as const;

export const samplePlanFeatures = [
  "Plan dzień po dniu",
  "Linki do Google Maps",
  "Noclegi i loty z linkami",
  "Kosztorys całego wyjazdu",
] as const;

export const samplePlanFiles = {
  full: "/przyklady/plan-pelny.pdf",
  short: "/przyklady/plan-lot-nocleg.pdf",
} as const;

export const comparison = {
  columns: ["Asystent w Podróży", "Biuro podróży", "Planowanie samemu"],
  rows: [
    {
      label: "Cena",
      values: [
        "Stała cena za cały wyjazd, od 149 zł",
        "Marża wliczona w pakiet, zwykle liczona za osobę",
        "0 zł, ale łatwo przepłacić",
      ],
    },
    {
      label: "Elastyczność",
      values: ["Trasa ułożona pod Ciebie", "Gotowe pakiety i terminy", "Pełna"],
    },
    {
      label: "Twój czas",
      values: ["Kilka minut na formularz", "Wybór z katalogu", "Wiele godzin researchu"],
    },
    {
      label: "Wsparcie",
      values: ["Odpowiedzi mailem po wysyłce planu", "Rezydent lub infolinia", "Brak"],
    },
    {
      label: "Rezerwacje",
      values: ["Robisz sam, z gotowymi linkami", "Robi biuro", "Robisz sam, wszystko od zera"],
    },
  ],
} as const;

export const homeFaq = [
  {
    question: "Czym różnisz się od biura podróży?",
    answer:
      "Biuro sprzedaje gotowe pakiety i samo organizuje wyjazd. Ja przygotowuję indywidualny plan podróży, a rezerwacje robisz sam, bez marży pośrednika. Nie jestem organizatorem turystyki.",
  },
  {
    question: "Czy rezerwujesz loty i hotele?",
    answer:
      "Nie. Dostajesz plan z linkami do rezerwacji i rezerwujesz sam, na swoje dane. Znasz wszystkie warunki i masz kontakt bezpośrednio z przewoźnikiem i obiektem.",
  },
  {
    question: "Ile kosztuje plan i od czego zależy cena?",
    answer:
      "Od 149 do 1290 zł za cały wyjazd do 4 osób. Cena zależy od długości wyjazdu i zakresu: Lot + nocleg, Lot + nocleg + propozycje albo Pełny plan dzień po dniu.",
  },
  {
    question: "Jak szybko dostanę plan i co, jeśli zamówię w weekend?",
    answer:
      "Plan wysyłam w ciągu 24 godzin od płatności i kompletnego formularza. Jeśli muszę o coś dopytać, czas liczę od Twojej odpowiedzi. Termin 24 godzin liczę w dni robocze. Zamówienia złożone w sobotę, w niedzielę lub w święto realizuję do końca najbliższego dnia roboczego – zwykle w poniedziałek.",
  },
  {
    question: "Czy mogę poprosić o poprawki?",
    answer:
      "Tak. W cenie każdego pakietu są 2 rundy poprawek. Wystarczy odpisać na maila z planem i napisać, co zmienić – poprawioną wersję wysyłam w ciągu 24 godzin w dni robocze.",
  },
] as const;
