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

## Etap 02 – layout i strona główna (2026-12-01, gałąź `feat/etap-02-strona-glowna`)

- Grupa tras `src/app/(site)/` z layoutem: link „Przejdź do treści”, `SiteHeader` (sticky, menu od 1080 px, menu mobilne z `aria-expanded`/`aria-controls`, zamykanie Esc i kliknięciem w link, powrót fokusu), `SiteFooter`, pływający przycisk „Zamów plan” (poniżej 1080 px, po przewinięciu 560 px, ukryty przy sekcji `#zamow` i otwartym menu). `/styleguide` zostaje poza grupą.
- Strona główna 1:1 z `design/Strona glowna.dc.html`: hero ze slajdami (Ken Burns, trasa samolotu, pauza, wybór slajdu; przy `prefers-reduced-motion` statyczny kadr), pasek korzyści, „Jak to działa” z pasem „Na czym polega różnica”, rodzaje wyjazdów, cennik z przełącznikiem zakresu (ARIA tabs, strzałki), tabelą „Co dostajesz”, pozostałymi pakietami i voucherem, nagłówek sekcji `#zamow` (formularz w kolejnym etapie), przykładowy plan (przewijany podgląd w ramce tabletu + PDF-y w `public/przyklady/`), porównanie, opinie (placeholdery z projektu), FAQ na `<details name="faq">`, CTA końcowe.
- Komponenty w `src/components/site/`, treści w `src/content/home.ts` i `navigation.ts`, ceny w groszach w `src/features/pricing/catalog.ts`, `formatPrice` w `src/lib/money.ts`. Linki do formularza z parametrami pod preselekcję: `/?pakiet=…&zakres=…#zamow`, `/?rodzaj=…#zamow`.
- Obrazy przez `next/image` (`formats: avif, webp`), `preload` tylko dla pierwszego zdjęcia hero. Zdjęcia skopiowane do `public/img/` – 15 plików jest uciętych (patrz `design/README.md`); dekoder ich nie optymalizuje, więc Next serwuje oryginalny JPEG do czasu podmiany.
- Indeksowanie: flaga `NEXT_PUBLIC_SITE_INDEXABLE` (domyślnie wyłączona) → `noindex, nofollow` w metadanych layoutu głównego i `Disallow: /` w `robots.txt`. Dane firmy, e-mail i social media z env z placeholderami z projektu.
- Dostępność: linki w tekście coral-600 z podkreśleniem (jak w projekcie), kreska „—” w tabeli zakresów w `ink-500` (4,9:1) + ukryte „nie”/„tak”, gwiazdki z `role="img"`, przewijane regiony (tabela porównania, podgląd planu) dostępne z klawiatury, nazwy przycisków „Wybieram – {pakiet}”.
- Zgodność z projektem sprawdzona przez Playwright MCP przy 1440 i 390 px: wysokości wszystkich sekcji zgodne co do piksela (poza `#zamow` bez formularza), brak poziomego przewijania.
- Testy: 30 jednostkowych, 26 e2e (+4 pominięte celowo per viewport).

### Poprawki etapu 02 – nawigacja i menu mobilne (2026-12-01)

- Menu (desktop i mobile) prowadzi do sekcji strony głównej kotwicami (`#jak-to-dziala`, `#cennik`, `#przykladowy-plan`, `#opinie`, `#faq`, `#kontakt`, CTA `#zamow`); na podstronach `/#sekcja` (`sectionHref` w `src/content/navigation.ts`). Sekcja przykładowego planu ma id `przykladowy-plan`.
- Linki do podstron: kolumny stopki bez zmian, w sekcjach linki z projektu („Cały proces krok po kroku”, „Pełny cennik w tabeli”, „Wszystkie pytania”, „rodzaje wyjazdów”) oraz nowe „Zobacz więcej” (`MoreLink`) w sekcjach „Przykładowy plan” (`/przykladowy-plan`) i „Dlaczego ja” (`/o-mnie`).
- Płynne przewijanie: `motion-safe:scroll-smooth` na `html` + `data-scroll-behavior="smooth"` (Next 16 nie wygładza przejść między trasami). Usunięty `scroll-padding-top` z `html` – sumował się ze `scroll-margin-top` sekcji (offset 144 px). Header ma łącznie 72 px (ramka w środku), więc `scroll-mt-header` = wysokość headera.
- Aktywna pozycja menu: `useActiveSection` (IntersectionObserver, linia na 40% wysokości okna), `aria-current="location"`, kolor coral-600 + podkreślenie.
- Menu mobilne jako drawer pod headerem: burger animowany w X, panel slide + fade i przyciemnione tło (250 ms, tylko transform/opacity), zamykanie linkiem, tłem i Esc (fokus wraca na przycisk), blokada przewijania (`overflow-hidden` na `html`), reszta strony `inert`, pułapka fokusu w headerze i panelu, `aria-expanded`/`aria-controls`; przy `prefers-reduced-motion` bez animacji.
- Sekcja `#zamow`: nagłówek z projektu + kontener `#formularz` z `OrderForm` (`src/features/order/order-form.tsx`) – na razie przycisk „Przejdź do zamówienia” → `/zamowienie`; ten sam komponent trafi na `/zamowienie` w etapie 5.
- Testy: 34 jednostkowe, 36 e2e (nowy `e2e/navigation.spec.ts`: kotwice pod headerem, aktywne menu, drawer, reduced motion).

### Przegląd etapu 02 (2026-12-01)

- Pauza w hero zatrzymuje także samolot na trasie (`SVGSVGElement.pauseAnimations()`); wcześniej animacja SMIL leciała dalej mimo „Zatrzymaj film” (WCAG 2.2.2). Test e2e sprawdza `animationsPaused()` i stan wszystkich animacji CSS.
- CTA końcowe ma ten sam panel sterowania co hero (pauza, nazwa miejsca, licznik, wybór zdjęcia); oba panele jako `role="group"` z etykietą, przyciski zdjęć z numerem („… – zdjęcie 2 z 3”).
- Tabela zakresów: znaczki ✓ we wszystkich kolumnach w `success-600` (7,1:1), aktywną kolumnę wyróżnia tylko tło.
- `src/lib/env.ts` (Zod 4): walidacja zmiennych środowiskowych z bezpiecznymi wartościami domyślnymi; social media tylko `https://` z poprawną domeną – niepoprawne adresy są pomijane, a kolumna „Social media” w stopce znika, gdy nie ma żadnego adresu.
- `robots.txt`: bez dyrektywy `Host`, z linią `Sitemap: {NEXT_PUBLIC_SITE_URL}/sitemap.xml` (zadziała po dodaniu `sitemap.ts` w etapie 3).
- Panel menu mobilnego zawsze w DOM (`hidden` gdy zamknięty, `inert` w trakcie zamykania) – `aria-controls` wskazuje istniejący element.
- `ExternalLink`: `target="_blank"`, `rel="noopener noreferrer"` i ukryty dopisek „(otwiera się w nowej karcie)” (przy linkach z `aria-label` dopisek trafia do etykiety).
- Nowe tokeny w `tokens.css` (rozmiary tekstu: `logo`, `logo-lg`, `voucher-name`, `voucher-price`, `price-sm`, `title-sm`, `column-title`, `tile-title`, `lead-lg`, `step-title`, `tab`, `table`, `table-head`, `caption`, `tag`, `micro`; promienie: `bar`, `line`, `tag`, `block`, `paper`) i rozszerzony `tailwind-merge` w `cn()`; w `src/components/site` nie ma już wartości `text-[…]` ani `rounded-[…]` wpisanych na sztywno. Wysokości sekcji przy 1440 i 390 px bez zmian.
- Testy: 56 jednostkowych (nowe: `Slideshow`, `useActiveSection`, `FloatingOrderButton`, `ExternalLink`/`MoreLink`, `parseEnv`), 38 e2e. Polyfille jsdom (`matchMedia`, `AnimationEvent`) w `vitest.polyfills.ts`, ładowanym przed `@testing-library/react`.

### Zadania na etap 3 (z przeglądu etapu 02)

- [ ] Open Graph (`opengraph-image` + metadane OG/Twitter) razem z podstronami.
- [ ] `src/app/sitemap.ts` (strona główna + podstrony) – `robots.txt` już wskazuje `/sitemap.xml`.
- [ ] JSON-LD (Organization, FAQPage, Service/Offer) dopiero po uzupełnieniu treści – bez placeholderów `[UZUPEŁNIJ]` w danych strukturalnych.

## Etap 03 – podstrony SSG i SEO (2026-12-01, gałąź `feat/etap-03-podstrony-seo`)

- Treści 33 podstron przeniesione skryptem 1:1 z `design/tresci-*.js` do `src/content/pages/` (`service-pages.ts`, `package-pages.ts`, `destination-pages.ts`, `trip-kind-pages.ts`; typy w `types.ts`, rejestr w `index.ts`) – zweryfikowane: wszystkie 1561 teksty źródłowe występują w danych bez zmian. Linki z hash-routingu zamienione na ścieżki (`#/x` → `/x`, `#zamow/city/full` → `/?pakiet=city&zakres=full#zamow`, `#plan-pelny` → PDF).
- Trasy (wszystkie prerenderowane): `(site)/[slug]` (11 stron usług + 3 prawne), huby `/kierunki`, `/rodzaje`, `/pakiety` i szablony `/kierunki/[slug]` (13), `/rodzaje/[slug]` (5), `/pakiety/[slug]` (4) z `generateStaticParams`. Przy `cacheComponents` nie ma `dynamicParams` – nieznany slug kończy się `notFound()`. Trasy z `[slug]` mają `export const instant = false` (wymóg Partial Prefetching dla `params` poza `<Suspense>`); wariant z `<Suspense>` odrzucony, bo nieznany slug zwracał wtedy status 200 zamiast 404.
- Adresy wg `docs/sitemap-seo.md` (decyzja z planu): `/pakiety/sprawdzenie-planu` i `/polityka-cookies`.
- Szablon podstrony w `src/components/content/` (PageHero z okruszkami i HeroFigure/placeholderem, ContentSection z DataTable/CardGrid/BulletList/LinkPills, PageFaq, RelatedLinks, EndCta), `LegalPageView`, `NotFoundView`. FAQ strony głównej i podstron na wspólnym `FaqAccordion` (`<details name="faq">`).
- `/cennik`: przełącznik zakresu (`PricingScope`) w sekcji „Cennik planu podróży – tabela”. `/przykladowy-plan`: oba CTA pobierają PDF z `public/przyklady/`.
- 404: `(site)/not-found.tsx` + `app/not-found.tsx` (z nagłówkiem i stopką przez nowy `SiteShell`), `noindex`.
- SEO: `buildPageMetadata()` (title `absolute`, description, canonical, Open Graph `pl_PL`, Twitter `summary_large_image`); obrazy OG przez `next/og` (`opengraph-image.tsx` dla strony głównej, `[slug]`, hubów i landingów; fonty Newsreader/Figtree woff w `src/assets/fonts/`, ładowane na poziomie modułu – dzięki temu obrazy są statyczne); `app/sitemap.ts` (37 adresów); `robots.txt` blokuje `/panel`, `/api`, `/zamowienie`, `/dziekuje` (gdy strona indeksowalna).
- JSON-LD (`src/lib/seo/json-ld.ts`): `ProfessionalService` z `sameAs` (w layoucie), `WebSite`, `Service` + `AggregateOffer` (PLN, 79–1290, liczone z katalogu cen), `BreadcrumbList`, `FAQPage` (pytania z `[UZUPEŁNIJ]` pomijane), helper `articleJsonLd` na przyszły blog. Dane firmy trafiają do JSON-LD dopiero bez placeholderów.
- Linkowanie: landingi kierunków, rodzajów i pakietów dostają w „Zobacz też” brakujące linki do cennika, przykładowego planu i FAQ; na stronie głównej nowe „Zobacz więcej” → `/kierunki` (Rodzaje wyjazdów) i `/pakiety` (Cennik). Menu bez zmian.
- Nowe tokeny: `text-h2-related`, `text-h1-legal`, `text-h1-404`, `text-display-404`, `color-teal-700` (tło placeholdera zdjęcia z projektu).
- Opisy meta stron prawnych napisane na nowo (w projekcie = opis strony głównej) – zatwierdzone.
- Testy: 117 jednostkowych (nowe: unikalność title/description, linki wewnętrzne do istniejących stron, ≥ 2 linki przychodzące, jeden H1 i brak przeskoków poziomów nagłówków na każdej z 33 podstron + prawne + 404, sitemap, robots, metadane, JSON-LD).
