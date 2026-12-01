export type Slide = { id: string; src: string; place: string; position?: string };

export const homeMeta = {
  title: "Indywidualny plan podróży w 24 h | Asystent w Podróży",
  description:
    "Indywidualny plan podróży na zamówienie: loty, noclegi, atrakcje i kosztorys w PDF z linkami. Plan w 24 h, płatność online, od 149 zł za wyjazd.",
};

export const heroSlides: readonly Slide[] = [
  { id: "positano", src: "/img/positano.jpg", place: "Positano, Włochy" },
  { id: "scooter", src: "/img/scooter.jpg", place: "Rzym, Włochy" },
  { id: "palm", src: "/img/palm.jpg", place: "Tropikalna plaża" },
  { id: "tuscany", src: "/img/tuscany.jpg", place: "Toskania, Włochy" },
  {
    id: "venicetw",
    src: "/img/venicetw.jpg",
    place: "Wenecja, Włochy",
    position: "object-[center_40%]",
  },
];

export const ctaSlides: readonly Slide[] = [
  { id: "golden", src: "/img/golden.jpg", place: "Zachód słońca nad oceanem" },
  { id: "sunset", src: "/img/sunset.jpg", place: "Zachód słońca nad oceanem" },
  { id: "seashore", src: "/img/seashore.jpg", place: "Wybrzeże" },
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
    alt: "Plaża z turkusowym morzem – wakacje nad morzem",
    src: "/img/clearsea.jpg",
  },
  {
    name: "City break",
    slug: "city-break",
    alt: "Most Rialto nad Canal Grande w Wenecji – city break",
    src: "/img/rialto.jpg",
  },
  {
    name: "Podróż poślubna",
    slug: "podroz-poslubna",
    alt: "Palmy kokosowe nad oceanem – podróż poślubna",
    src: "/img/coconut.jpg",
  },
  {
    name: "Wyjazd firmowy / integracja",
    slug: "wyjazd-firmowy",
    alt: "Panorama Florencji z katedrą – wyjazd firmowy",
    src: "/img/florence.jpg",
  },
  {
    name: "Wyjazd rodzinny z dziećmi",
    slug: "rodzinny-z-dziecmi",
    alt: "Kolorowe domy Manaroli nad morzem – wyjazd z dziećmi",
    src: "/img/manarola.jpg",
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
    alt: "Port w Portofino – wyjazd ze znajomymi",
    src: "/img/portofino.jpg",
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

export const reviews = [
  {
    quote: "[UZUPEŁNIJ: treść prawdziwej opinii z Google]",
    author: "[UZUPEŁNIJ: imię]",
    trip: "[UZUPEŁNIJ: kierunek · długość wyjazdu]",
    alt: "Koloseum w Rzymie o poranku",
    src: "/img/colosseum.jpg",
  },
  {
    quote: "[UZUPEŁNIJ: treść prawdziwej opinii z Google]",
    author: "[UZUPEŁNIJ: imię]",
    trip: "[UZUPEŁNIJ: kierunek · długość wyjazdu]",
    alt: "Miasteczko na wzgórzu w Toskanii",
    src: "/img/village.jpg",
  },
  {
    quote: "[UZUPEŁNIJ: treść prawdziwej opinii z Google]",
    author: "[UZUPEŁNIJ: imię]",
    trip: "[UZUPEŁNIJ: kierunek · długość wyjazdu]",
    alt: "Tropikalna zatoka z turkusową wodą",
    src: "/img/tropical.jpg",
  },
] as const;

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
      "Plan wysyłam w ciągu 24 godzin od płatności i kompletnego formularza. Jeśli muszę o coś dopytać, czas liczę od Twojej odpowiedzi. Weekendy: [UZUPEŁNIJ: zasady].",
  },
  {
    question: "Czy mogę poprosić o poprawki?",
    answer:
      "Tak. W cenie jest [UZUPEŁNIJ: liczba] rund poprawek. Wystarczy odpisać na maila z planem i napisać, co zmienić.",
  },
] as const;
