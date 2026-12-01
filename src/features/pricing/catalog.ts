export const scopeIds = ["flight", "tips", "full"] as const;
export type ScopeId = (typeof scopeIds)[number];

export type Scope = {
  id: ScopeId;
  short: string;
  name: string;
  description: string;
};

export const scopes: readonly Scope[] = [
  {
    id: "flight",
    short: "Lot + nocleg",
    name: "Lot + nocleg",
    description:
      "Znajduję najlepsze połączenie lotnicze i nocleg z wybranym wyżywieniem, wysyłam linki do rezerwacji. Bez planu zwiedzania.",
  },
  {
    id: "tips",
    short: "Lot + nocleg + propozycje",
    name: "Lot + nocleg + propozycje na miejscu",
    description:
      "Do lotu i noclegu dodaję transfer z lotniska, wynajem auta i listę polecanych atrakcji, restauracji i plaż. Zwiedzasz w swoim tempie.",
  },
  {
    id: "full",
    short: "Pełny plan",
    name: "Pełny plan dzień po dniu",
    description:
      "Kompletny harmonogram każdego dnia, trasa na mapie, bilety, transport lokalny, kosztorys i wsparcie mailowe w trakcie wyjazdu.",
  },
];

export const defaultScope: ScopeId = "full";

export type PackageId = "check" | "city" | "week" | "long" | "premium" | "biz";

type BasePackage = {
  id: PackageId;
  name: string;
  sub: string;
  description: string;
  from?: boolean;
  popular?: boolean;
};

export type LengthPackage = BasePackage & { prices: Record<ScopeId, number> };
export type OtherPackage = BasePackage & { price: number; cta: string };

export const lengthPackages: readonly LengthPackage[] = [
  {
    id: "city",
    name: "City break",
    sub: "do 4 dni",
    description: "Krótki wyjazd do miasta, zaplanowany co do godziny.",
    prices: { flight: 14900, tips: 24900, full: 34900 },
  },
  {
    id: "week",
    name: "Tydzień",
    sub: "5–8 dni",
    description: "Klasyczny urlop – jedno lub dwa miejsca, spokojne tempo.",
    popular: true,
    prices: { flight: 24900, tips: 44900, full: 64900 },
  },
  {
    id: "long",
    name: "Dłuższa podróż",
    sub: "9–14 dni",
    description: "Objazdówka lub kilka regionów z przejazdami.",
    prices: { flight: 34900, tips: 69000, full: 99000 },
  },
  {
    id: "premium",
    name: "Podróż poślubna / premium",
    sub: "do 14 dni, dalekie kierunki",
    description: "Daleki kierunek dopracowany w szczegółach, z przesiadkami i formalnościami.",
    from: true,
    prices: { flight: 44900, tips: 89000, full: 129000 },
  },
];

export const otherPackages: readonly OtherPackage[] = [
  {
    id: "check",
    name: "Sprawdzenie Twojego planu",
    sub: "masz już plan",
    description: "Zweryfikuję plan, który już masz, i dam konkretne poprawki.",
    price: 7900,
    cta: "Wybieram",
  },
  {
    id: "biz",
    name: "Wyjazd firmowy",
    sub: "wycena po formularzu, faktura",
    description: "Integracja lub wyjazd zespołu. Wycenę przygotuję po formularzu.",
    from: true,
    price: 89000,
    cta: "Poproś o wycenę",
  },
];

export const scopeFeatures: readonly { label: string; scopes: readonly ScopeId[] }[] = [
  { label: "Lot z linkiem do rezerwacji", scopes: ["flight", "tips", "full"] },
  { label: "Nocleg z wybranym wyżywieniem", scopes: ["flight", "tips", "full"] },
  { label: "Kosztorys", scopes: ["flight", "tips", "full"] },
  { label: "Transfer z lotniska", scopes: ["tips", "full"] },
  { label: "Wynajem auta (opcjonalnie)", scopes: ["tips", "full"] },
  { label: "Polecane atrakcje, restauracje i plaże", scopes: ["tips", "full"] },
  { label: "Harmonogram dzień po dniu", scopes: ["full"] },
  { label: "Trasa na mapie, bilety i transport lokalny", scopes: ["full"] },
  { label: "Wsparcie mailowe w trakcie wyjazdu", scopes: ["full"] },
];

export const voucherFromPrice = 34900;

export function orderHref(params: { pakiet?: string; zakres?: ScopeId; rodzaj?: string } = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) query.set(key, value);
  }
  const search = query.toString();
  return `/${search ? `?${search}` : ""}#zamow`;
}
