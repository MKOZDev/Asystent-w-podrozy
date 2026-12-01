export const siteConfig = {
  name: "Asystent w Podróży",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Indywidualny plan podróży na zamówienie: loty, noclegi, atrakcje i kosztorys w PDF z linkami. Plan w 24 h, płatność online, od 149 zł za wyjazd.",
} as const;
