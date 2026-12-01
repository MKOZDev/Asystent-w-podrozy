# Changelog

## Etap 01 – fundament projektu (2026-12-01, gałąź `feat/etap-01-fundament`)

- Next.js 16.4.6 (App Router, `src/`, Turbopack, Cache Components), React 19.3, TypeScript strict (`noUncheckedIndexedAccess`), pnpm 12.
- Tailwind 4.3 ładowany przez `@tailwindcss/turbopack` (bez PostCSS). Tokeny w `src/styles/tokens.css` 1:1 z `docs/architektura.md` (sekcja 2.9); `globals.css` importuje tailwind, `tw-animate-css` i tokeny.
- shadcn/ui (`components.json`, styl new-york, Radix): `button`, `input`, `textarea`, `label`, `checkbox`, `select`, `card` przepisane na wymiary i tokeny z projektu (przyciski 44–60 px, warianty `default`/`cta`/`outline`/`outline-light`/`secondary`/`ghost`/`link`, pola 54 px, `rounded-input`, focus `shadow-focus`). Własne: `Chip`, `SectionHeading`/`Eyebrow`. `cn()` z rozszerzonym `tailwind-merge` o tokeny `text-*`, `rounded-*`, `shadow-*`.
- Fonty przez `next/font/google`: Newsreader (oś `opsz`, kursywa) i Figtree, podzbiory `latin` + `latin-ext`.
- Strona `/styleguide` (`noindex, nofollow`): kolory, typografia, przyciski, pola formularza, karty, promienie i cienie. Zweryfikowana przez Playwright MCP z `design/Strona glowna.dc.html` – wyliczone style (kolory, fonty, rozmiary, promienie, cienie, wysokości kontrolek) zgodne; brak poziomego przewijania na 390 px.
- Narzędzia: ESLint 9 flat config (`core-web-vitals`, `typescript`, `prettier`, zakaz `any`), Prettier + `prettier-plugin-tailwindcss`, Vitest 5 (jsdom, Testing Library), Playwright (Chromium desktop 1280 px + mobile 390 px), husky + lint-staged + commitlint (Conventional Commits).
- Skrypty: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:watch`, `e2e`, `format`, `format:check`.
- Testy: 10 jednostkowych (`cn`, `Button`, `Chip`), 6 e2e (`/styleguide` na desktop i mobile).
- Otwarte: `.env.example` nie został utworzony – blokuje go reguła `deny: Edit(./.env*)` w `.claude/settings.json` (treść w podsumowaniu etapu). `.gitignore` ma już wyjątek `!.env.example`.

### Przegląd etapu 01 (2026-12-01)

- Widoczny focus klawiatury na każdym tle: obrys `ring` + wewnętrzny biały pierścień 2 px (wcześniej granatowy obrys znikał na granatowych sekcjach).
- `Button` w wariancie `link` nie dziedziczy już paddingu i wysokości z rozmiaru.
- Gwiazdki oceny w karcie opinii z `role="img"` (etykieta `aria-label` na zwykłym `span` jest ignorowana).
- Strona główna (placeholder): title i description z projektu, tymczasowo `noindex` do czasu wdrożenia właściwej strony.
- `poweredByHeader: false`; Playwright zawsze buduje świeży serwer (`reuseExistingServer: false`).
- Testy: 11 jednostkowych, 8 e2e (w tym focus na ciemnym tle).
