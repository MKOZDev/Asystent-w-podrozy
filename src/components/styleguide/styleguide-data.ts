export type Swatch = {
  token: string;
  hex: string;
  className: string;
  usage: string;
};

export type SwatchGroup = {
  title: string;
  swatches: Swatch[];
};

export const colorGroups: SwatchGroup[] = [
  {
    title: "Granat",
    swatches: [
      {
        token: "navy-950",
        hex: "#0C2236",
        className: "bg-navy-950",
        usage: "Stopka, pasek korzyści",
      },
      { token: "navy-900", hex: "#12304A", className: "bg-navy-900", usage: "Kolor główny marki" },
      {
        token: "navy-700",
        hex: "#1C4363",
        className: "bg-navy-700",
        usage: "Wyróżniona kolumna porównania",
      },
      {
        token: "navy-600",
        hex: "#23415C",
        className: "bg-navy-600",
        usage: "Obramowania na ciemnym tle",
      },
      { token: "navy-500", hex: "#2A4560", className: "bg-navy-500", usage: "Detal ramki tabletu" },
    ],
  },
  {
    title: "Koral",
    swatches: [
      {
        token: "coral-900",
        hex: "#8E3420",
        className: "bg-coral-900",
        usage: "Tekst na coral-100",
      },
      { token: "coral-700", hex: "#A8412A", className: "bg-coral-700", usage: "Hover CTA" },
      { token: "coral-600", hex: "#BF4D33", className: "bg-coral-600", usage: "CTA" },
      {
        token: "coral-400",
        hex: "#C98270",
        className: "bg-coral-400",
        usage: "CTA w trakcie ładowania",
      },
      {
        token: "coral-300",
        hex: "#F4B9A6",
        className: "bg-coral-300",
        usage: "Akcent na ciemnym tle",
      },
      {
        token: "coral-100",
        hex: "#F6DDD5",
        className: "bg-coral-100",
        usage: "Etykieta „w ciągu 24 h”",
      },
    ],
  },
  {
    title: "Krem, piasek i złoto",
    swatches: [
      { token: "cream-50", hex: "#FBF7F0", className: "bg-cream-50", usage: "Tło strony" },
      {
        token: "sand-100",
        hex: "#F3ECE0",
        className: "bg-sand-100",
        usage: "Tło formularza, przełączników",
      },
      {
        token: "sand-200",
        hex: "#F1E7D6",
        className: "bg-sand-200",
        usage: "Panel vouchera, tło ikon",
      },
      { token: "sand-300", hex: "#EADBC0", className: "bg-sand-300", usage: "Hover panelu PDF" },
      {
        token: "sand-400",
        hex: "#E6D5B8",
        className: "bg-sand-400",
        usage: "Eyebrow na ciemnym tle",
      },
      { token: "sand-500", hex: "#E3D3B6", className: "bg-sand-500", usage: "Dekoracyjne „404”" },
      { token: "gold-700", hex: "#7A5C30", className: "bg-gold-700", usage: "Eyebrow" },
      { token: "gold-800", hex: "#5E4724", className: "bg-gold-800", usage: "Tekst na sand-200" },
    ],
  },
  {
    title: "Linie i kamień",
    swatches: [
      { token: "line-100", hex: "#F0E8DA", className: "bg-line-100", usage: "Wiersze tabel" },
      {
        token: "line-200",
        hex: "#F0E7D8",
        className: "bg-line-200",
        usage: "Ramka ilustracji kroków",
      },
      { token: "line-300", hex: "#EFE7D9", className: "bg-line-300", usage: "Separatory, FAQ" },
      { token: "line-400", hex: "#EFE4D2", className: "bg-line-400", usage: "Ramki kart" },
      { token: "line-500", hex: "#ECE3D3", className: "bg-line-500", usage: "Linia nagłówka" },
      { token: "line-600", hex: "#E6DDCC", className: "bg-line-600", usage: "Nieaktywny postęp" },
      { token: "line-700", hex: "#E6DAC6", className: "bg-line-700", usage: "Linie w kartach cen" },
      { token: "line-800", hex: "#DED3C1", className: "bg-line-800", usage: "Ramki pól i chipów" },
      { token: "line-900", hex: "#D9CBB2", className: "bg-line-900", usage: "Oś czasu" },
      {
        token: "stone-400",
        hex: "#D5CCBD",
        className: "bg-stone-400",
        usage: "Wyłączony przełącznik",
      },
      {
        token: "stone-500",
        hex: "#C9BCA5",
        className: "bg-stone-500",
        usage: "„—” w tabeli zakresów",
      },
      { token: "stone-600", hex: "#B9A88C", className: "bg-stone-600", usage: "Ramka checkboxa" },
    ],
  },
  {
    title: "Tekst",
    swatches: [
      { token: "ink-900", hex: "#1B2733", className: "bg-ink-900", usage: "Tekst podstawowy" },
      { token: "ink-800", hex: "#2E3A46", className: "bg-ink-800", usage: "Treść podstron" },
      { token: "ink-700", hex: "#46525E", className: "bg-ink-700", usage: "Tekst drugorzędny" },
      { token: "ink-600", hex: "#5B6672", className: "bg-ink-600", usage: "Tekst wyciszony" },
      { token: "ink-500", hex: "#66717C", className: "bg-ink-500", usage: "Podpisy, placeholdery" },
    ],
  },
  {
    title: "Mgła (tekst na ciemnym tle)",
    swatches: [
      {
        token: "mist-100",
        hex: "#E8EEF1",
        className: "bg-mist-100",
        usage: "Blok mapy w miniaturze PDF",
      },
      {
        token: "mist-200",
        hex: "#D5DDE4",
        className: "bg-mist-200",
        usage: "Opisy w pasku korzyści",
      },
      {
        token: "mist-300",
        hex: "#C9D3DC",
        className: "bg-mist-300",
        usage: "Tekst na ciemnym tle",
      },
      {
        token: "mist-400",
        hex: "#AEBBC7",
        className: "bg-mist-400",
        usage: "Wyciszony na ciemnym tle",
      },
      { token: "mist-500", hex: "#8C9BA9", className: "bg-mist-500", usage: "Copyright w stopce" },
      {
        token: "mist-600",
        hex: "#6F8396",
        className: "bg-mist-600",
        usage: "Strzałki w panelu „Zwykle”",
      },
    ],
  },
  {
    title: "Stany",
    swatches: [
      { token: "select-50", hex: "#F3F6F8", className: "bg-select-50", usage: "Wybrana karta" },
      {
        token: "success-50",
        hex: "#F3F7F4",
        className: "bg-success-50",
        usage: "Aktywna kolumna tabeli",
      },
      {
        token: "success-300",
        hex: "#8FAE9C",
        className: "bg-success-300",
        usage: "✓ w nieaktywnej kolumnie",
      },
      {
        token: "success-600",
        hex: "#2F6B4F",
        className: "bg-success-600",
        usage: "Sukces, ukończony krok",
      },
      { token: "danger-50", hex: "#FBEAE8", className: "bg-danger-50", usage: "Tło alertu" },
      {
        token: "danger-200",
        hex: "#E7B2AD",
        className: "bg-danger-200",
        usage: "Ramka karty z błędem",
      },
      { token: "danger-600", hex: "#B3261E", className: "bg-danger-600", usage: "Błędy walidacji" },
      { token: "danger-800", hex: "#8C1D17", className: "bg-danger-800", usage: "Tekst alertu" },
      { token: "star-500", hex: "#D39A2C", className: "bg-star-500", usage: "Gwiazdki opinii" },
      { token: "paper-bg", hex: "#E9E4DA", className: "bg-paper-bg", usage: "Tło za stronami PDF" },
      { token: "paper-line", hex: "#EADFCC", className: "bg-paper-line", usage: "Linie w PDF" },
    ],
  },
];

export type TypeSample = {
  token: string;
  spec: string;
  className: string;
  sample: string;
};

export const typeSamples: TypeSample[] = [
  {
    token: "text-display-xl",
    spec: "Newsreader 500 · clamp(52px, 8vw, 110px) / 1",
    className: "font-serif text-display-xl font-medium text-navy-900",
    sample: "Gdzie lecimy?",
  },
  {
    token: "text-display",
    spec: "Newsreader 500 · clamp(42px, 6.2vw, 88px) / 1",
    className: "font-serif text-display font-medium text-navy-900",
    sample: "Indywidualny plan podróży – Ty tylko się pakujesz",
  },
  {
    token: "text-h1",
    spec: "Newsreader 500 · clamp(40px, 5.2vw, 68px) / 1.03",
    className: "font-serif text-h1 font-medium text-navy-900",
    sample: "Ile kosztuje zaplanowanie podróży?",
  },
  {
    token: "text-h2",
    spec: "Newsreader 500 · clamp(34px, 4.2vw, 54px) / 1.06",
    className: "font-serif text-h2 font-medium text-navy-900",
    sample: "Jak zamówić plan podróży: trzy kroki po Twojej stronie",
  },
  {
    token: "text-h2-content",
    spec: "Newsreader 500 · clamp(30px, 3.6vw, 44px) / 1.08",
    className: "font-serif text-h2-content font-medium text-navy-900",
    sample: "Cennik planu podróży – tabela",
  },
  {
    token: "text-h3-form",
    spec: "Newsreader 500 · clamp(26px, 3vw, 34px) / 1.1",
    className: "font-serif text-h3-form font-medium text-navy-900",
    sample: "Kierunek i termin",
  },
  {
    token: "text-price",
    spec: "Newsreader 500 · 34px / 1",
    className: "font-serif text-price font-medium text-navy-900",
    sample: "649 zł",
  },
  {
    token: "text-card-title",
    spec: "Newsreader 500 · 23px / 1.15",
    className: "font-serif text-card-title font-medium text-navy-900",
    sample: "Dłuższa podróż",
  },
  {
    token: "text-quote",
    spec: "Newsreader 400 · 19px / 1.45",
    className: "font-serif text-quote text-ink-900",
    sample: "„Czytelny PDF, który otworzysz w telefonie także offline.”",
  },
  {
    token: "text-lead",
    spec: "Figtree 400 · clamp(18px, 1.5vw, 20px) / 1.6",
    className: "text-lead text-ink-800",
    sample:
      "Zaplanowanie podróży u mnie kosztuje od 149 do 1290 zł za cały wyjazd do 4 osób. Cena zależy od dwóch rzeczy: długości wyjazdu i zakresu planu.",
  },
  {
    token: "text-body-lg",
    spec: "Figtree 400 · 17px / 1.7",
    className: "text-body-lg text-ink-800",
    sample:
      "Płacisz raz, za cały wyjazd do 4 osób. Plan na tydzień w pełnym zakresie to 649 zł, czyli ok. 81 zł za dzień planowania.",
  },
  {
    token: "text-body",
    spec: "Figtree 400 · 16px / 1.55",
    className: "text-body text-ink-600",
    sample: "Wybierasz, wypełniasz, płacisz. Plan podróży w 24 godziny przygotowuję ja.",
  },
  {
    token: "text-ui",
    spec: "Figtree 600 · 15px / 1.5",
    className: "text-ui font-semibold text-ink-900",
    sample: "Orientacyjny budżet na cały wyjazd",
  },
  {
    token: "text-sm",
    spec: "Figtree 500 · 14px / 1.4",
    className: "text-sm font-medium text-danger-600",
    sample: "Wpisz miasto, z którego chcesz wylecieć, np. Warszawa.",
  },
  {
    token: "text-xs",
    spec: "Figtree 500 · 13px / 1.3",
    className: "text-xs font-medium text-ink-500",
    sample: "Przewiń dokument w podglądzie · 10 stron",
  },
  {
    token: "text-eyebrow",
    spec: "Figtree 600 · 13px · tracking 0.14em · wersaliki",
    className: "text-eyebrow uppercase text-gold-700",
    sample: "Jak to działa",
  },
];

export const radiusSamples = [
  { token: "rounded-checkbox", value: "7px", className: "rounded-checkbox" },
  { token: "rounded-badge", value: "8px", className: "rounded-badge" },
  { token: "rounded-tile", value: "12px", className: "rounded-tile" },
  { token: "rounded-input", value: "14px", className: "rounded-input" },
  { token: "rounded-control", value: "16px", className: "rounded-control" },
  { token: "rounded-option", value: "18px", className: "rounded-option" },
  { token: "rounded-panel", value: "20px", className: "rounded-panel" },
  { token: "rounded-card-sm", value: "22px", className: "rounded-card-sm" },
  { token: "rounded-card", value: "24px", className: "rounded-card" },
  { token: "rounded-feature", value: "28px", className: "rounded-feature" },
  { token: "rounded-band", value: "32px", className: "rounded-band" },
  { token: "rounded-full", value: "999px", className: "rounded-full" },
] as const;

export const shadowSamples = [
  { token: "shadow-card", className: "shadow-card" },
  { token: "shadow-panel", className: "shadow-panel" },
  { token: "shadow-form", className: "shadow-form" },
  { token: "shadow-tile", className: "shadow-tile" },
  { token: "shadow-featured", className: "shadow-featured" },
  { token: "shadow-voucher", className: "shadow-voucher" },
  { token: "shadow-device", className: "shadow-device" },
  { token: "shadow-dialog", className: "shadow-dialog" },
  { token: "shadow-fab", className: "shadow-fab" },
  { token: "shadow-tab", className: "shadow-tab" },
  { token: "shadow-segment", className: "shadow-segment" },
  { token: "shadow-paper", className: "shadow-paper" },
] as const;
