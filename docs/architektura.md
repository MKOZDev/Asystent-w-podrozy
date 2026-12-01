# Architektura – Asystent w Podróży

Dokument przygotowany na podstawie `CLAUDE.md`, całego folderu `design/` oraz `docs/` (na start pusty). Nic nie zostało jeszcze zaimplementowane. Mapa podstron, meta i nagłówki SEO są w [`docs/sitemap-seo.md`](./sitemap-seo.md).

Spis treści:

1. Mapa podstron (skrót)
2. Mapa tokenów → `src/styles/tokens.css` (Tailwind 4 `@theme`) + mapowanie na zmienne shadcn/ui
3. Docelowa struktura `src/`
4. Rzeczy niejasne w projekcie

---

## 1. Mapa podstron (skrót)

Szczegóły (title, description, H1, sekcje, komponenty) – `docs/sitemap-seo.md`.

| Grupa            | Adresy                                                                                                                                                                                               | Szablon                                                                           |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Strona główna    | `/`                                                                                                                                                                                                  | `HomePage` – 10 sekcji, w tym formularz 3 kroki i cennik z przełącznikiem zakresu |
| Usługi           | `/cennik`, `/jak-to-dziala`, `/pakiety`, `/pakiety/{city-break, tydzien, 2-tygodnie, sprawdzenie-planu}`, `/podroz-poslubna`, `/vouchery`, `/wyjazd-firmowy`, `/przykladowy-plan`, `/o-mnie`, `/faq` | `ContentPage`                                                                     |
| Kierunki         | `/kierunki` + 13 landingów                                                                                                                                                                           | `ContentPage`                                                                     |
| Rodzaje wyjazdów | `/rodzaje` + 5 landingów                                                                                                                                                                             | `ContentPage`                                                                     |
| Prawne           | `/regulamin`, `/polityka-prywatnosci`, `/polityka-cookies`                                                                                                                                           | `LegalPage`                                                                       |
| Transakcyjne     | `/zamowienie/potwierdzenie` (noindex)                                                                                                                                                                | `OrderConfirmation`                                                               |
| Systemowe        | 404                                                                                                                                                                                                  | `not-found.tsx`                                                                   |

Wszystkie podstrony treściowe korzystają z jednego szablonu z projektu (hero z breadcrumbs → sekcje H2 → FAQ → „Zobacz też” → końcowe CTA), więc w kodzie będą to dane w `src/content/` + jeden zestaw komponentów, a nie 33 osobne układy.

---

## 2. Mapa tokenów

### 2.1. Skąd wartości

Wszystkie wartości pochodzą z inline-stylów w `design/*.dc.html` (zliczone skryptem). Nie dodałem żadnego koloru ani rozmiaru spoza projektu. Kolory użyte 1–2 razy jako jednorazowe tła kafli przed załadowaniem zdjęcia (`#2E5A6B`, `#5B4A3A`, `#7A4B3E`, `#34493F`, `#3C5F78`, `#4A3D52`, `#3F4F5A`, `#2F5E5A`, `#7A5A3E`, `#3E5B3A`) traktuję jako dane treści (pole `tone` przy zdjęciu), a nie tokeny. Kolory marek płatności (`#1A1F71` VISA) zostają w komponencie logotypów płatności.

### 2.2. Kolory

| Token         | Wartość   | Użycie w projekcie                                                                              |
| ------------- | --------- | ----------------------------------------------------------------------------------------------- |
| `navy-950`    | `#0C2236` | stopka, pasek korzyści w hero, hover przycisków granatowych, tło CTA końcowego, ramka podglądu  |
| `navy-900`    | `#12304A` | **kolor główny marki** – nagłówki, przyciski „Dalej”, wybrane chipy, linki, tła sekcji ciemnych |
| `navy-700`    | `#1C4363` | wyróżniona kolumna tabeli porównania                                                            |
| `navy-600`    | `#23415C` | obramowania na ciemnym tle                                                                      |
| `navy-500`    | `#2A4560` | detal ramki tabletu                                                                             |
| `coral-600`   | `#BF4D33` | **CTA** („Zamów plan”, „Zapłać”), numery kroków, kropki list, linki „Zobacz przykład”           |
| `coral-700`   | `#A8412A` | hover CTA                                                                                       |
| `coral-400`   | `#C98270` | przycisk płatności w trakcie ładowania (disabled)                                               |
| `coral-300`   | `#F4B9A6` | akcenty na ciemnym tle („Najczęściej wybierany”, wyróżnienie w H3)                              |
| `coral-100`   | `#F6DDD5` | tło etykiety „w ciągu 24 h”                                                                     |
| `coral-900`   | `#8E3420` | tekst na `coral-100`                                                                            |
| `cream-50`    | `#FBF7F0` | **tło strony**, tła sekcji naprzemiennych, panele w formularzu                                  |
| `sand-100`    | `#F3ECE0` | tło sekcji formularza, tło przełącznika zakresu i segmentu dat, tło ikon FAQ                    |
| `sand-200`    | `#F1E7D6` | panel vouchera, tło ikon, link do PDF na ekranie po płatności                                   |
| `sand-300`    | `#EADBC0` | hover linku do PDF                                                                              |
| `sand-400`    | `#E6D5B8` | eyebrow na ciemnym tle, logo na ciemnym tle, linie dekoracyjne                                  |
| `sand-500`    | `#E3D3B6` | dekoracyjne „404”                                                                               |
| `gold-700`    | `#7A5C30` | **eyebrow** (napisy nad nagłówkami), „Asystent” w logo, ceny w kartach zakresu                  |
| `gold-800`    | `#5E4724` | tekst na `sand-200`, numer zamówienia                                                           |
| `line-100`    | `#F0E8DA` | linie wierszy tabel                                                                             |
| `line-200`    | `#F0E7D8` | ramka ilustracji kroków                                                                         |
| `line-300`    | `#EFE7D9` | separatory, linie FAQ, kropki nieaktywnych kroków                                               |
| `line-400`    | `#EFE4D2` | ramki kart i paneli                                                                             |
| `line-500`    | `#ECE3D3` | dolna linia nagłówka                                                                            |
| `line-600`    | `#E6DDCC` | nieaktywny pasek postępu, ramki kafli płatności, skeleton w miniaturze PDF                      |
| `line-700`    | `#E6DAC6` | linie w kartach cen, podsumowaniu                                                               |
| `line-800`    | `#DED3C1` | **ramki pól formularza i chipów**                                                               |
| `line-900`    | `#D9CBB2` | przerywana linia osi czasu                                                                      |
| `stone-400`   | `#D5CCBD` | wyłączony przełącznik (switch)                                                                  |
| `stone-500`   | `#C9BCA5` | „—” w tabeli zakresów                                                                           |
| `stone-600`   | `#B9A88C` | ramka checkboxa i chipów specjalnych (przerywana)                                               |
| `ink-900`     | `#1B2733` | **tekst podstawowy**                                                                            |
| `ink-800`     | `#2E3A46` | treść podstron (akapity, lead)                                                                  |
| `ink-700`     | `#46525E` | tekst drugorzędny                                                                               |
| `ink-600`     | `#5B6672` | tekst wyciszony (opisy)                                                                         |
| `ink-500`     | `#66717C` | podpisy, placeholdery, etykiety pomocnicze                                                      |
| `mist-100`    | `#E8EEF1` | blok mapy w miniaturze PDF                                                                      |
| `mist-200`    | `#D5DDE4` | opisy w pasku korzyści (na `navy-950`)                                                          |
| `mist-300`    | `#C9D3DC` | tekst na ciemnym tle                                                                            |
| `mist-400`    | `#AEBBC7` | tekst wyciszony na ciemnym tle                                                                  |
| `mist-500`    | `#8C9BA9` | stopka – copyright                                                                              |
| `mist-600`    | `#6F8396` | strzałki w panelu „Zwykle”                                                                      |
| `select-50`   | `#F3F6F8` | tło wybranej karty zakresu / pakietu / metody płatności                                         |
| `success-600` | `#2F6B4F` | ✓, ukończone kroki, sukces kodu rabatowego                                                      |
| `success-300` | `#8FAE9C` | ✓ w nieaktywnej kolumnie tabeli                                                                 |
| `success-50`  | `#F3F7F4` | tło aktywnej kolumny tabeli zakresów                                                            |
| `danger-600`  | `#B3261E` | błędy walidacji, gwiazdka wymaganego pola                                                       |
| `danger-800`  | `#8C1D17` | tekst alertu błędu                                                                              |
| `danger-200`  | `#E7B2AD` | ramka karty z błędem                                                                            |
| `danger-50`   | `#FBEAE8` | tło alertu błędu                                                                                |
| `star-500`    | `#D39A2C` | gwiazdki opinii                                                                                 |
| `paper-bg`    | `#E9E4DA` | tło za stronami PDF                                                                             |
| `paper-line`  | `#EADFCC` | linie w dokumentach PDF                                                                         |
| `canvas`      | `#ECE6DB` | tło stron prezentacyjnych w design/ (tylko referencja, nie w aplikacji)                         |

Przezroczystości z projektu (np. `rgba(255,255,255,.14)` linie na granacie, `rgba(18,48,74,.72)` nakładka CTA) realizujemy modyfikatorem Tailwind, np. `border-white/14`, `bg-navy-900/72`.

### 2.3. Fonty

| Rola                                        | Font                                                   | Wagi / style z projektu                    | Ładowanie                                                           |
| ------------------------------------------- | ------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------- |
| Nagłówki, ceny, cytaty, logo („w Podróży”)  | **Newsreader** (opsz 6–72)                             | 400, 500; italic 400, 500                  | `next/font/google`, `variable: --font-newsreader`, `axes: ['opsz']` |
| Tekst, UI, przyciski, formularze            | **Figtree**                                            | 400, 500, 600, 700, 800 (800 tylko „BLIK”) | `next/font/google`, `variable: --font-figtree`                      |
| Numer vouchera, podpis placeholdera zdjęcia | systemowy monospace (`ui-monospace, Menlo, monospace`) | 500                                        | –                                                                   |

Fallbacki z projektu: `Georgia, serif` i `system-ui, sans-serif`.

### 2.4. Typografia (rozmiar / interlinia / tracking / waga)

| Token              | Wartość z projektu                                      | Gdzie                                                                            |
| ------------------ | ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `text-display-xl`  | `clamp(52px, 8vw, 110px)` / 1 / -0.03em, serif 500      | „Gdzie lecimy?”                                                                  |
| `text-display`     | `clamp(42px, 6.2vw, 88px)` / 1 / -0.025em, serif 500    | H1 hero                                                                          |
| `text-h1`          | `clamp(40px, 5.2vw, 68px)` / 1.03 / -0.022em, serif 500 | H1 podstron                                                                      |
| `text-h1-sm`       | `clamp(40px, 6vw, 64px)` / 1.02 / -0.02em               | H1 ekranu po płatności (prawne: 60px / 1.04, 404: `clamp(36px,5vw,56px)` / 1.05) |
| `text-h2`          | `clamp(34px, 4.2vw, 54px)` / 1.06 / -0.018em, serif 500 | H2 sekcji strony głównej, H2 FAQ                                                 |
| `text-h2-end`      | `clamp(34px, 4.6vw, 58px)` / 1.05 / -0.02em             | H2 końcowego CTA podstron                                                        |
| `text-h2-content`  | `clamp(30px, 3.6vw, 44px)` / 1.08 / -0.016em            | H2 sekcji podstron                                                               |
| `text-h3-band`     | `clamp(30px, 3.4vw, 44px)` / 1.08 / -0.015em            | H3 w panelach (różnica, voucher)                                                 |
| `text-h3-form`     | `clamp(26px, 3vw, 34px)` / 1.1                          | H3 kroków formularza, H2 „Zobacz też”                                            |
| `text-price`       | 34px / 1 / -0.015em, serif 500                          | cena w karcie                                                                    |
| `text-total`       | 32px / 1 / -0.02em                                      | „Do zapłaty”                                                                     |
| `text-card-title`  | 23px / 1.15–1.2, serif 500                              | nazwy pakietów, H3 kart                                                          |
| `text-quote`       | 19px / 1.45, serif 400                                  | cytat opinii                                                                     |
| `text-lead`        | `clamp(18px, 1.5vw, 20px)` / 1.6, sans 400              | lead hero i podstron                                                             |
| `text-body-lg`     | 17px / 1.7 (treść) lub 1.55                             | akapity podstron, opisy sekcji                                                   |
| `text-body`        | 16px / 1.55–1.6                                         | tekst standardowy, odpowiedzi FAQ                                                |
| `text-ui`          | 15px / 1.5                                              | etykiety pól, chipy, linki stopki                                                |
| `text-sm`          | 14px / 1.4                                              | pomoc, błędy                                                                     |
| `text-xs`          | 13px / 1.3                                              | podpisy                                                                          |
| `text-eyebrow`     | 13px / 1, 600, tracking 0.14em, uppercase               | napisy nad H2 (12px / 0.12em w panelach)                                         |
| `text-logo-kicker` | 10px / 1, 700, tracking 0.2em, uppercase                | „Asystent” w logo                                                                |

### 2.5. Promienie

| Token              | Wartość | Gdzie                                                                                             |
| ------------------ | ------- | ------------------------------------------------------------------------------------------------- |
| `rounded-checkbox` | 7px     | checkboxy zgód                                                                                    |
| `rounded-badge`    | 8px     | logotypy płatności, cyfry BLIK                                                                    |
| `rounded-tile`     | 12px    | kafelki ikon, wiersze ilustracji                                                                  |
| `rounded-input`    | 14px    | pola tekstowe, chipy długości, alerty, przycisk „Zastosuj”                                        |
| `rounded-control`  | 16px    | liczniki osób, kafle płatności, wiersze pakietów                                                  |
| `rounded-option`   | 18px    | karty zakresu, panel faktury                                                                      |
| `rounded-panel`    | 20px    | ilustracje kroków, panele w formularzu, karta pakietu, tabela porównania                          |
| `rounded-card-sm`  | 22px    | pozostałe pakiety, podsumowanie, karta vouchera, kafle opinii                                     |
| `rounded-card`     | 24px    | karty cen, kafle rodzajów, opinie, tabele podstron, baner cookies                                 |
| `rounded-feature`  | 28px    | panel vouchera, zdjęcie hero podstron                                                             |
| `rounded-band`     | 32px    | panel „Na czym polega różnica”, ramka tabletu, karta formularza (desktop: `clamp(22px,3vw,32px)`) |
| `rounded-full`     | 999px   | przyciski, chipy, przełączniki, ikony okrągłe                                                     |

### 2.6. Cienie

| Token                 | Wartość                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------- |
| `shadow-card`         | `0 1px 2px rgb(18 48 74 / .05), 0 20px 40px -28px rgb(18 48 74 / .4)` (opinie)              |
| `shadow-panel`        | `0 1px 2px rgb(18 48 74 / .05), 0 24px 50px -34px rgb(18 48 74 / .45)` (ekran po płatności) |
| `shadow-form`         | `0 1px 2px rgb(18 48 74 / .06), 0 30px 70px -40px rgb(18 48 74 / .45)` (karta formularza)   |
| `shadow-tile`         | `0 20px 40px -28px rgb(18 48 74 / .6)` (kafle rodzajów)                                     |
| `shadow-featured`     | `0 30px 60px -30px rgb(18 48 74 / .7)` (karta „Najczęściej wybierany”)                      |
| `shadow-voucher`      | `0 30px 50px -28px rgb(12 34 54 / .8)`                                                      |
| `shadow-device`       | `0 40px 80px -40px rgb(12 34 54 / .75)` (ramka tabletu)                                     |
| `shadow-dialog`       | `0 2px 6px rgb(12 34 54 / .08), 0 30px 60px -20px rgb(12 34 54 / .45)` (baner cookies)      |
| `shadow-fab`          | `0 14px 30px -10px rgb(12 34 54 / .55)`                                                     |
| `shadow-tab`          | `0 4px 14px -4px rgb(18 48 74 / .3)` (aktywny zakres w cenniku)                             |
| `shadow-segment`      | `0 2px 8px -2px rgb(18 48 74 / .25)` (aktywny segment dat)                                  |
| `shadow-chip-lift`    | `0 12px 22px -12px rgb(18 48 74 / .8)` (ilustracja kroku 1)                                 |
| `shadow-paper`        | `0 14px 26px -16px rgb(18 48 74 / .6)` (miniatura PDF)                                      |
| `shadow-paper-sm`     | `0 8px 16px -10px rgb(18 48 74 / .6)` (ikona PDF)                                           |
| `shadow-thumb`        | `0 1px 3px rgb(0 0 0 / .25)` (gałka przełącznika)                                           |
| `shadow-focus`        | `0 0 0 4px rgb(18 48 74 / .14)` (focus pola)                                                |
| `shadow-focus-danger` | `0 0 0 4px rgb(179 38 30 / .14)` (focus pola z błędem)                                      |

### 2.7. Odstępy i układ

Skala Tailwind zostaje domyślna (`--spacing: 0.25rem`): wartości z projektu (6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 32 px) to `1.5`, `2`, `2.5`, `3`, `3.5`, `4`, `4.5`, `5`, `5.5`, `6`, `6.5`, `7`, `8`. Dodatkowo tokeny układu:

| Token                  | Wartość                   | Gdzie                                                     |
| ---------------------- | ------------------------- | --------------------------------------------------------- |
| `--container-page`     | 1240px                    | `max-w-page` – główny kontener                            |
| `--container-form`     | 880px                     | karta formularza                                          |
| `--container-narrow`   | 780px                     | ekran po płatności, strony prawne, 404                    |
| `--container-prose`    | 760px                     | akapity podstron (H2: 820px → `--container-prose-wide`)   |
| `--spacing-gutter`     | `clamp(16px, 4vw, 40px)`  | boczny padding kontenera                                  |
| `--spacing-section`    | `clamp(64px, 8vw, 112px)` | pionowy padding sekcji strony głównej                     |
| `--spacing-section-sm` | `clamp(48px, 6vw, 80px)`  | sekcje podstron                                           |
| `--spacing-header`     | 72px                      | wysokość nagłówka i `scroll-margin-top` (formularz: 90px) |
| `--breakpoint-nav`     | 1080px (67.5rem)          | przełączenie nawigacji desktop/mobile (`nav:`)            |

Wysokości kontrolek (min. 44px – cel dotykowy): chip 46px, przycisk drugorzędny 48px, „Wybieram” 52px, pole 54px, przycisk 56px, CTA hero 58px, „Zapłać” 60px.

### 2.8. Animacje

| Token                | Keyframes                                                                              | Gdzie                                       |
| -------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------- |
| `animate-spin-slow`  | `awpspin` – rotate 360°, .8–.9s linear                                                 | spinner płatności                           |
| `animate-ken-burns`  | `awpkb` – scale(1.16) translate(-1.5%,1%) → scale(1.02)                                | slajdy hero i CTA                           |
| `animate-progress`   | `awpbar` – scaleX(0→1), linear                                                         | paski postępu slajdów                       |
| `animate-pulse-ring` | `awppulse` – r 5→22, opacity .9→0                                                      | (zdefiniowane, nieużyte w aktualnej wersji) |
| `animate-rise`       | `awpup` – opacity 0, translateY(16px) → none, .3s                                      | pływający przycisk                          |
| reveal               | opacity 0, translateY(26px) → none, .9s `cubic-bezier(.2,.7,.2,1)`, opóźnienia 0–360ms | sekcje przy przewijaniu                     |

Wszystkie animacje wyłączane przy `prefers-reduced-motion: reduce` (wariant `motion-safe:`).

### 2.9. `src/styles/tokens.css` – propozycja (Tailwind 4)

Składnia sprawdzona w aktualnej dokumentacji shadcn/ui (theming, Tailwind v4): zmienne shadcn w `:root`, udostępnione Tailwindowi przez `@theme inline`. Tokeny marki są w `@theme` (generują klasy `bg-navy-900`, `rounded-card`, `shadow-form`, `text-h2` itd.). Plik zostanie utworzony w etapie implementacji – poniżej docelowa treść.

```css
@theme {
  --color-navy-950: #0c2236;
  --color-navy-900: #12304a;
  --color-navy-700: #1c4363;
  --color-navy-600: #23415c;
  --color-navy-500: #2a4560;

  --color-coral-900: #8e3420;
  --color-coral-700: #a8412a;
  --color-coral-600: #bf4d33;
  --color-coral-400: #c98270;
  --color-coral-300: #f4b9a6;
  --color-coral-100: #f6ddd5;

  --color-cream-50: #fbf7f0;
  --color-sand-100: #f3ece0;
  --color-sand-200: #f1e7d6;
  --color-sand-300: #eadbc0;
  --color-sand-400: #e6d5b8;
  --color-sand-500: #e3d3b6;
  --color-gold-700: #7a5c30;
  --color-gold-800: #5e4724;

  --color-line-100: #f0e8da;
  --color-line-200: #f0e7d8;
  --color-line-300: #efe7d9;
  --color-line-400: #efe4d2;
  --color-line-500: #ece3d3;
  --color-line-600: #e6ddcc;
  --color-line-700: #e6dac6;
  --color-line-800: #ded3c1;
  --color-line-900: #d9cbb2;
  --color-stone-400: #d5ccbd;
  --color-stone-500: #c9bca5;
  --color-stone-600: #b9a88c;

  --color-ink-900: #1b2733;
  --color-ink-800: #2e3a46;
  --color-ink-700: #46525e;
  --color-ink-600: #5b6672;
  --color-ink-500: #66717c;

  --color-mist-100: #e8eef1;
  --color-mist-200: #d5dde4;
  --color-mist-300: #c9d3dc;
  --color-mist-400: #aebbc7;
  --color-mist-500: #8c9ba9;
  --color-mist-600: #6f8396;

  --color-select-50: #f3f6f8;
  --color-success-50: #f3f7f4;
  --color-success-300: #8fae9c;
  --color-success-600: #2f6b4f;
  --color-danger-50: #fbeae8;
  --color-danger-200: #e7b2ad;
  --color-danger-600: #b3261e;
  --color-danger-800: #8c1d17;
  --color-star-500: #d39a2c;
  --color-paper-bg: #e9e4da;
  --color-paper-line: #eadfcc;

  --font-serif: var(--font-newsreader), Georgia, serif;
  --font-sans: var(--font-figtree), system-ui, sans-serif;
  --font-mono: ui-monospace, Menlo, monospace;

  --text-display-xl: clamp(3.25rem, 8vw, 6.875rem);
  --text-display-xl--line-height: 1;
  --text-display-xl--letter-spacing: -0.03em;
  --text-display: clamp(2.625rem, 6.2vw, 5.5rem);
  --text-display--line-height: 1;
  --text-display--letter-spacing: -0.025em;
  --text-h1: clamp(2.5rem, 5.2vw, 4.25rem);
  --text-h1--line-height: 1.03;
  --text-h1--letter-spacing: -0.022em;
  --text-h1-sm: clamp(2.5rem, 6vw, 4rem);
  --text-h1-sm--line-height: 1.02;
  --text-h1-sm--letter-spacing: -0.02em;
  --text-h2: clamp(2.125rem, 4.2vw, 3.375rem);
  --text-h2--line-height: 1.06;
  --text-h2--letter-spacing: -0.018em;
  --text-h2-end: clamp(2.125rem, 4.6vw, 3.625rem);
  --text-h2-end--line-height: 1.05;
  --text-h2-end--letter-spacing: -0.02em;
  --text-h2-content: clamp(1.875rem, 3.6vw, 2.75rem);
  --text-h2-content--line-height: 1.08;
  --text-h2-content--letter-spacing: -0.016em;
  --text-h3-band: clamp(1.875rem, 3.4vw, 2.75rem);
  --text-h3-band--line-height: 1.08;
  --text-h3-band--letter-spacing: -0.015em;
  --text-h3-form: clamp(1.625rem, 3vw, 2.125rem);
  --text-h3-form--line-height: 1.1;
  --text-price: 2.125rem;
  --text-price--line-height: 1;
  --text-price--letter-spacing: -0.015em;
  --text-total: 2rem;
  --text-total--line-height: 1;
  --text-total--letter-spacing: -0.02em;
  --text-card-title: 1.4375rem;
  --text-card-title--line-height: 1.15;
  --text-quote: 1.1875rem;
  --text-quote--line-height: 1.45;
  --text-lead: clamp(1.125rem, 1.5vw, 1.25rem);
  --text-lead--line-height: 1.6;
  --text-body-lg: 1.0625rem;
  --text-body-lg--line-height: 1.7;
  --text-body: 1rem;
  --text-body--line-height: 1.55;
  --text-ui: 0.9375rem;
  --text-ui--line-height: 1.5;
  --text-sm: 0.875rem;
  --text-sm--line-height: 1.4;
  --text-xs: 0.8125rem;
  --text-xs--line-height: 1.3;
  --text-eyebrow: 0.8125rem;
  --text-eyebrow--line-height: 1;
  --text-eyebrow--letter-spacing: 0.14em;
  --text-eyebrow--font-weight: 600;
  --text-logo-kicker: 0.625rem;
  --text-logo-kicker--line-height: 1;
  --text-logo-kicker--letter-spacing: 0.2em;
  --text-logo-kicker--font-weight: 700;

  --radius-checkbox: 7px;
  --radius-badge: 8px;
  --radius-tile: 12px;
  --radius-input: 14px;
  --radius-control: 16px;
  --radius-option: 18px;
  --radius-panel: 20px;
  --radius-card-sm: 22px;
  --radius-card: 24px;
  --radius-feature: 28px;
  --radius-band: 32px;

  --shadow-card: 0 1px 2px rgb(18 48 74 / 0.05), 0 20px 40px -28px rgb(18 48 74 / 0.4);
  --shadow-panel: 0 1px 2px rgb(18 48 74 / 0.05), 0 24px 50px -34px rgb(18 48 74 / 0.45);
  --shadow-form: 0 1px 2px rgb(18 48 74 / 0.06), 0 30px 70px -40px rgb(18 48 74 / 0.45);
  --shadow-tile: 0 20px 40px -28px rgb(18 48 74 / 0.6);
  --shadow-featured: 0 30px 60px -30px rgb(18 48 74 / 0.7);
  --shadow-voucher: 0 30px 50px -28px rgb(12 34 54 / 0.8);
  --shadow-device: 0 40px 80px -40px rgb(12 34 54 / 0.75);
  --shadow-dialog: 0 2px 6px rgb(12 34 54 / 0.08), 0 30px 60px -20px rgb(12 34 54 / 0.45);
  --shadow-fab: 0 14px 30px -10px rgb(12 34 54 / 0.55);
  --shadow-tab: 0 4px 14px -4px rgb(18 48 74 / 0.3);
  --shadow-segment: 0 2px 8px -2px rgb(18 48 74 / 0.25);
  --shadow-chip-lift: 0 12px 22px -12px rgb(18 48 74 / 0.8);
  --shadow-paper: 0 14px 26px -16px rgb(18 48 74 / 0.6);
  --shadow-paper-sm: 0 8px 16px -10px rgb(18 48 74 / 0.6);
  --shadow-thumb: 0 1px 3px rgb(0 0 0 / 0.25);
  --shadow-focus: 0 0 0 4px rgb(18 48 74 / 0.14);
  --shadow-focus-danger: 0 0 0 4px rgb(179 38 30 / 0.14);

  --container-page: 1240px;
  --container-form: 880px;
  --container-narrow: 780px;
  --container-prose: 760px;
  --container-prose-wide: 820px;
  --spacing-gutter: clamp(16px, 4vw, 40px);
  --spacing-section: clamp(64px, 8vw, 112px);
  --spacing-section-sm: clamp(48px, 6vw, 80px);
  --spacing-header: 72px;

  --breakpoint-nav: 67.5rem;

  --ease-reveal: cubic-bezier(0.2, 0.7, 0.2, 1);
  --animate-spin-slow: spin-slow 0.9s linear infinite;
  --animate-ken-burns: ken-burns 7.8s ease-out forwards;
  --animate-progress: progress 6s linear forwards;
  --animate-rise: rise 0.3s ease-out;

  @keyframes spin-slow {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes ken-burns {
    from {
      transform: scale(1.16) translate3d(-1.5%, 1%, 0);
    }
    to {
      transform: scale(1.02) translate3d(0, 0, 0);
    }
  }
  @keyframes progress {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
}

:root {
  --radius: 14px;
  --background: var(--color-cream-50);
  --foreground: var(--color-ink-900);
  --card: #ffffff;
  --card-foreground: var(--color-ink-900);
  --popover: #ffffff;
  --popover-foreground: var(--color-ink-900);
  --primary: var(--color-navy-900);
  --primary-foreground: #ffffff;
  --secondary: var(--color-sand-100);
  --secondary-foreground: var(--color-navy-900);
  --muted: var(--color-sand-100);
  --muted-foreground: var(--color-ink-600);
  --accent: var(--color-sand-200);
  --accent-foreground: var(--color-navy-900);
  --destructive: var(--color-danger-600);
  --border: var(--color-line-400);
  --input: var(--color-line-800);
  --ring: var(--color-navy-900);
  --cta: var(--color-coral-600);
  --cta-hover: var(--color-coral-700);
  --cta-foreground: #ffffff;
  --success: var(--color-success-600);
  --success-foreground: #ffffff;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-cta: var(--cta);
  --color-cta-hover: var(--cta-hover);
  --color-cta-foreground: var(--cta-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
}
```

Uwagi do pliku:

- `globals.css` (osobny plik) zawiera `@import "tailwindcss";`, `@import "tw-animate-css";` (wymagane przez shadcn), `@import "./tokens.css";` oraz `@layer base` (`body` → `bg-background text-foreground font-sans antialiased`, `a` → `text-navy-900 hover:text-coral-600`).
- Celowo **pomijam** skalę `--radius-sm…4xl` liczoną z `--radius` przez `calc()` (domyślny scaffold shadcn): projekt ma konkretne promienie, więc komponenty shadcn po instalacji przepinamy na `rounded-input`, `rounded-card` itd. (`--radius: 14px` = promień pól).
- **Bez trybu ciemnego** (`.dark`) – projekt go nie przewiduje.
- Tokeny `chart-*` i `sidebar-*` z shadcn pomijamy (brak wykresów i sidebara w projekcie). Jeśli powstanie panel admina z sidebarem – dodamy je wtedy.
- `tokens.css` nie zawiera komentarzy (zasada z `CLAUDE.md`) – opis jest w tym dokumencie.

### 2.10. Mapowanie na zmienne shadcn/ui

| Zmienna shadcn                                        | Token marki                       | Wartość   | Uzasadnienie (gdzie w projekcie)                                    |
| ----------------------------------------------------- | --------------------------------- | --------- | ------------------------------------------------------------------- |
| `--background`                                        | `cream-50`                        | `#FBF7F0` | tło `body`                                                          |
| `--foreground`                                        | `ink-900`                         | `#1B2733` | kolor tekstu `body`                                                 |
| `--card` / `--popover`                                | biały                             | `#FFFFFF` | karta formularza, opinie, baner cookies                             |
| `--card-foreground` / `--popover-foreground`          | `ink-900`                         | `#1B2733` |                                                                     |
| `--primary`                                           | `navy-900`                        | `#12304A` | „Dalej”, wybrane chipy, checkboxy, przełączniki, przyciski obrysowe |
| `--primary-foreground`                                | biały                             | `#FFFFFF` |                                                                     |
| `--secondary`                                         | `sand-100`                        | `#F3ECE0` | tło segmentów / tabów, ikon FAQ                                     |
| `--secondary-foreground`                              | `navy-900`                        | `#12304A` |                                                                     |
| `--muted`                                             | `sand-100`                        | `#F3ECE0` |                                                                     |
| `--muted-foreground`                                  | `ink-600`                         | `#5B6672` | opisy pod nagłówkami                                                |
| `--accent`                                            | `sand-200`                        | `#F1E7D6` | hover/tło ikon, panel vouchera                                      |
| `--accent-foreground`                                 | `navy-900`                        | `#12304A` |                                                                     |
| `--destructive`                                       | `danger-600`                      | `#B3261E` | błędy walidacji                                                     |
| `--border`                                            | `line-400`                        | `#EFE4D2` | ramki kart                                                          |
| `--input`                                             | `line-800`                        | `#DED3C1` | ramki pól i chipów                                                  |
| `--ring`                                              | `navy-900`                        | `#12304A` | focus: `ring-4 ring-ring/14` (= `shadow-focus`)                     |
| `--radius`                                            | `radius-input`                    | `14px`    | pola tekstowe                                                       |
| _(nowe)_ `--cta` / `--cta-hover` / `--cta-foreground` | `coral-600` / `coral-700` / biały |           | przyciski „Zamów plan”, „Zapłać” – wariant `Button variant="cta"`   |
| _(nowe)_ `--success` / `--success-foreground`         | `success-600` / biały             |           | ✓, ukończony krok, ikona sukcesu                                    |

Komponenty shadcn do użycia (kod dostosowany do projektu): `button` (warianty: `default` granat, `cta` koral, `outline` granatowy obrys, `outline-light` na ciemne tło, `ghost`), `input`, `textarea`, `select`, `checkbox`, `switch`, `radio-group`, `toggle-group` (chipy, przełącznik zakresu, segment dat), `slider` (budżet), `accordion` (FAQ), `dialog` (podgląd PDF), `sheet` (menu mobilne), `table`, `form` (React Hook Form + Zod), `label`, `breadcrumb`, `sonner` (opcjonalnie, komunikaty).

---

## 3. Docelowa struktura `src/`

Założenia: App Router, Server Components domyślnie, `"use client"` tylko dla interakcji (formularz, przełącznik zakresu, slajdy, akordeon, cookies, menu). Treści podstron jako typowane dane TS (migracja z `design/tresci-*.js`), nie z bazy – strony SSG. Baza tylko dla zamówień, płatności, vouchera/rabatów i (opcjonalnie) panelu admina.

```
src/
├─ app/
│  ├─ layout.tsx                      # <html lang="pl">, fonty next/font, metadataBase, globals.css
│  ├─ not-found.tsx                   # 404 (noindex)
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ icon.svg                        # z design/img/favicon.svg
│  ├─ (site)/                         # strony z nagłówkiem i stopką
│  │  ├─ layout.tsx                   # SiteHeader, SiteFooter, CookieBanner
│  │  ├─ page.tsx                     # strona główna
│  │  ├─ [...slug]/page.tsx           # ALBO osobne foldery – patrz niżej
│  │  ├─ cennik/page.tsx
│  │  ├─ jak-to-dziala/page.tsx
│  │  ├─ pakiety/page.tsx
│  │  ├─ pakiety/[slug]/page.tsx      # city-break, tydzien, 2-tygodnie, sprawdzenie-planu
│  │  ├─ podroz-poslubna/page.tsx
│  │  ├─ vouchery/page.tsx
│  │  ├─ wyjazd-firmowy/page.tsx
│  │  ├─ przykladowy-plan/page.tsx
│  │  ├─ o-mnie/page.tsx
│  │  ├─ faq/page.tsx
│  │  ├─ kierunki/page.tsx
│  │  ├─ kierunki/[slug]/page.tsx     # generateStaticParams z content/destinations
│  │  ├─ rodzaje/page.tsx
│  │  ├─ rodzaje/[slug]/page.tsx      # generateStaticParams z content/trip-types
│  │  ├─ regulamin/page.tsx
│  │  ├─ polityka-prywatnosci/page.tsx
│  │  ├─ polityka-cookies/page.tsx
│  │  └─ zamowienie/potwierdzenie/page.tsx   # noindex, dane z bazy po session_id
│  └─ api/
│     ├─ stripe/webhook/route.ts      # jedyne miejsce realizacji zamówienia (idempotentnie)
│     └─ auth/[...all]/route.ts       # Better Auth (jeśli powstanie panel)
├─ components/
│  ├─ ui/                             # shadcn/ui (generowane przez CLI, dostosowane)
│  ├─ layout/                         # SiteHeader, MainNav, MobileMenu, SiteFooter, CookieBanner, FloatingOrderButton, Logo
│  ├─ home/                           # Hero, HeroSlideshow, TrustBar, ProcessSteps, DifferenceBand, TripTypeTiles,
│  │                                  # FlightOnlyBanner, SamplePlanSection, ComparisonTable, ReviewCards, HomeFaq, FinalCta
│  ├─ content/                        # ContentPage, PageHero, Breadcrumbs, HeroFigure, ContentSection, DataTable,
│  │                                  # CardGrid, BulletList, LinkPills, FaqAccordion, RelatedLinks, EndCta, LegalPage
│  └─ shared/                         # SectionHeading (eyebrow + H2), Slideshow, Reveal, JsonLd, PaymentLogos, PdfThumb
├─ features/
│  ├─ pricing/                        # PricingSection, ScopeSwitch, PriceCards, ScopeComparisonTable, OtherPackages, VoucherPromo
│  │  └─ catalog.ts                   # pakiety, zakresy, ceny w groszach (jedno źródło prawdy dla UI, Stripe i testów)
│  ├─ order/                          # OrderForm (+ StepDestination, StepStyle, StepPackage), OrderSummary, chipy
│  │  ├─ schema.ts                    # Zod – schematy kroków (współdzielone klient/serwer)
│  │  ├─ actions.ts                   # server action: walidacja → zapis zamówienia (pending) → Stripe Checkout Session
│  │  └─ suggest-package.ts           # logika „Proponuję na podstawie Twoich odpowiedzi”
│  ├─ checkout/                       # stripe.ts (klient), create-session.ts, fulfill-order.ts (wywoływane z webhooka)
│  ├─ discounts/                      # kody rabatowe i vouchery (walidacja po stronie serwera)
│  ├─ sample-plan/                    # SamplePlanDialog, TabletPreview
│  └─ order-confirmation/             # OrderFacts, NextStepsTimeline
├─ content/                           # treści – 1:1 z design/tresci-*.js i seo-content.md
│  ├─ home.ts                         # meta, H1, lead, sekcje, FAQ strony głównej, opinie
│  ├─ services.ts                     # 13 stron usług
│  ├─ destinations.ts                 # hub + 13 kierunków
│  ├─ trip-types.ts                   # hub + 5 rodzajów
│  ├─ legal.ts                        # nagłówki stron prawnych
│  ├─ navigation.ts                   # nawigacja i kolumny stopki
│  └─ types.ts                        # typ ContentPageData (t, d, kw, h1, lead, cta, img, b[], faq[], rel[], end)
├─ emails/                            # React Email: OrderConfirmation, PlanDelivery (?), VoucherIssued (?) – patrz „Niejasne”
├─ pdf/                               # @react-pdf/renderer – szablony (zakres do ustalenia)
├─ server/
│  ├─ db/
│  │  ├─ client.ts                    # Drizzle + postgres
│  │  ├─ schema.ts                    # orders, payments, stripe_events (idempotencja), discount_codes, vouchers, (users/sessions – Better Auth)
│  │  └─ seed.ts
│  ├─ auth.ts                         # Better Auth
│  └─ email.ts                        # klient Resend
├─ lib/
│  ├─ env.ts                          # walidacja zmiennych środowiskowych (Zod)
│  ├─ money.ts                        # formatowanie groszy → „1 290 zł” (spacja niełamliwa jak w projekcie)
│  ├─ dates.ts                        # UTC ↔ Europe/Warsaw, termin „do {dzień, data, godzina}”
│  ├─ seo.ts                          # buildMetadata(page) – title/description/canonical/OG
│  ├─ json-ld.ts                      # Organization, BreadcrumbList, FAQPage, Service/Offer
│  └─ utils.ts                        # cn()
└─ styles/
   ├─ tokens.css                      # @theme – patrz sekcja 2.9
   └─ globals.css
```

Poza `src/`: `drizzle/` (migracje), `public/img/` (zdjęcia z `design/img/` po optymalizacji), `public/przyklady/` (PDF-y przykładowych planów), `e2e/` (Playwright), testy jednostkowe Vitest obok plików (`*.test.ts`), `docs/`.

Decyzje warte odnotowania:

- **Routing podstron**: osobne foldery dla stron usług (różnią się danymi strukturalnymi i czasem układem), dynamiczne `[slug]` dla kierunków, rodzajów i pakietów (identyczny szablon). Odrzucam jedno `[...slug]` – gorzej się typuje i trudniej o `generateStaticParams` per grupa.
- **Ceny**: `features/pricing/catalog.ts` w groszach (`14900`), cena w Stripe tworzona z katalogu po stronie serwera (`price_data`), nigdy z wartości z formularza.
- **Realizacja**: server action tworzy zamówienie `pending` i sesję Stripe Checkout → klient przechodzi do Stripe → webhook `checkout.session.completed` (oraz `checkout.session.async_payment_succeeded` dla P24/BLIK) zmienia status na `paid`, zapisuje `event.id` w `stripe_events` (unikalny), wysyła e-mail. Strona potwierdzenia tylko czyta stan.
- **Daty**: kolumny `timestamp with time zone` (UTC), wyświetlanie przez `Intl.DateTimeFormat('pl-PL', { timeZone: 'Europe/Warsaw' })`.

---

## 4. Rzeczy niejasne w projekcie

Pogrupowane według wpływu na pracę. ⛔ – blokuje implementację danej części, ⚠️ – trzeba zdecydować przed etapem, ℹ️ – drobne / do potwierdzenia.

### Repozytorium i dokumentacja

1. ⚠️ `docs/` jest pusty – `CLAUDE.md` i komenda `/etap` odwołują się do `docs/etapy-budowy-claude-code.md`, którego nie ma. Brak też `docs/changelog.md`.
2. ℹ️ W `design/` nie ma zrzutów ekranu (tylko `.thumbnail`); referencją wizualną są pliki `.dc.html` i `Widoki mobile i stany.dc.html` (24 ekrany mobilne 390 px).
3. ℹ️ Plik w repo nazywa się `claude.md` (małe litery). Na Windows działa, ale na Linux/CI narzędzia szukają `CLAUDE.md` – warto zmienić nazwę.
4. ℹ️ Są dwie wersje strony głównej: `Strona glowna.dc.html` i `Strona glowna v1.dc.html`. Przyjmuję, że obowiązuje wersja bez „v1” (nowsza, ma podstrony, 404 i SEO).

### Płatności i zamówienia (Stripe)

5. ⛔ **Wybór metody płatności w formularzu** (BLIK, Karta, Przelewy24, Apple Pay, Google Pay) – przy Stripe Checkout metodę wybiera się na stronie Stripe. Opcje: (a) usunąć kafle z kroku 3 i zostawić tylko logotypy, (b) zostawić kafle i przekazać wybraną metodę do sesji (`payment_method_types`), co ogranicza wybór na stronie Stripe; Apple Pay/Google Pay w Checkout działają w ramach `card` i nie da się ich wymusić osobno. Rekomendacja: (a).
6. ⛔ **Wyjazd firmowy** – bez płatności („Wyślij zgłoszenie do wyceny”, „Płacisz dopiero po akceptacji”). Jak wygląda późniejsza płatność? Proponuję: zgłoszenie zapisane jako `quote_requested` → po wycenie link do płatności (Stripe Checkout / Payment Link) → realizacja nadal z webhooka.
7. ⛔ **Pakiety „od”** (Podróż poślubna / premium od 449/890/1290 zł, firmowy od 890 zł) – „Jeśli trasa będzie wymagała więcej pracy, napiszę przed startem – nic nie dopłacasz bez Twojej zgody”. Brak opisu dopłaty: czy płacimy kwotę „od”, a dopłata to osobna płatność?
8. ⛔ **Więcej niż 4 osoby** – „Powyżej 4 osób przygotuję indywidualną wycenę – napiszę o niej w pierwszej odpowiedzi”, ale klient i tak płaci od razu. Czy blokować płatność powyżej 4 osób, czy pobierać cenę bazową i ewentualnie dopłatę?
9. ⚠️ **Kody rabatowe i vouchery** – w prototypie jeden kod `PODROZ10` (−10%). Brak: kto tworzy kody, typy (procent / kwota / pakiet), limity, ważność. Voucher opłacony na kwotę mniejszą niż pakiet – dopłata? Voucher na kwotę większą – „czy różnica przepada” jest jako `[UZUPEŁNIJ]`. Czy używać Stripe Promotion Codes, czy własnej tabeli?
10. ⛔ **Zakup vouchera** – CTA „Zamów voucher”/„Kup voucher” prowadzi do `#zamow`, czyli formularza planu. W projekcie nie ma formularza zakupu vouchera (wybór pakietu/kwoty, imię obdarowanego, dedykacja, e-mail), e-maila z voucherem ani PDF vouchera. Do zaprojektowania lub uproszczenia.
11. ⚠️ **Faktury** – „Sprzedawca zwolniony z VAT”, „na życzenie wystawiam fakturę bez VAT”. Czy faktury generuje aplikacja (PDF przez @react-pdf), Stripe Invoicing, czy zewnętrzny system (np. Fakturownia)?
12. ⚠️ **Numer zamówienia** – w prototypie `AWP-{4 cyfry}-{4 cyfry}` (losowy). Potrzebny format docelowy (np. sekwencja `AWP-2026-0001`), unikalny w bazie.
13. ⚠️ **Termin „do {data, godzina}”** na ekranie po płatności = teraz + 24 h. Zasady dla weekendów są jako `[UZUPEŁNIJ]` w FAQ i `/jak-to-dziala` – do ustalenia, bo wpływa na wyliczenie terminu.
14. ⚠️ **Sprawdzenie planu (79 zł)** – „Jak przesłać plan” + `[UZUPEŁNIJ: czy dodać pole do załączenia pliku w formularzu]`. Formularz 3-krokowy nie ma pola na plik ani na link. Do decyzji: upload (gdzie przechowujemy pliki?), link, czy mail po zakupie.
15. ℹ️ Pakiet „Sprawdzenie Twojego planu” przechodzi przez te same kroki 1–2 (kierunek, termin, zakres planu, budżet…), choć część pól nie ma dla niego sensu. Czy skracamy formularz dla tego pakietu?
16. ℹ️ Pakiet proponowany automatycznie: „ponad 14 dni” → Podróż poślubna / premium (opisany jako „do 14 dni”). Brak pakietu dla wyjazdów > 14 dni.

### Formularz

17. ⚠️ **Lista kierunków w formularzu ≠ landingi**. Formularz (17): m.in. Francja, Turcja, Egipt, Maroko, Zanzibar, USA, Meksyk – bez landingów. Landingi (13): Madera, Wyspy Kanaryjskie, Mauritius – brak w chipach. Czy synchronizować? (Treści są ostateczne, więc pytam, czy zmieniać listę chipów.)
18. ⚠️ **Rodzaje wyjazdów w formularzu ≠ landingi** – formularz: Wakacje, City break, Podróż poślubna, Wyjazd firmowy, Rodzinny z dziećmi, Romantyczny, Solo, Ze znajomymi, Inny; landingi: Roadtrip, Długi weekend, Tani wyjazd nie mają odpowiednika. CTA z `/rodzaje/roadtrip` itp. kierują do `#zamow` bez preselekcji.
19. ℹ️ Miesiące w selekcie są wpisane na sztywno (Grudzień 2026 – Październik 2027) – w produkcji generowane dynamicznie (np. 11 miesięcy od bieżącego). Do potwierdzenia zakres.
20. ℹ️ Telefon jest wymagany (min. 9 cyfr). Czy na pewno wymagany (minimalizacja danych RODO), i czy akceptujemy numery zagraniczne?
21. ℹ️ Deep linki z podstron (`#zamow/city/full`, `#zamow/check`, `#zamow/biz`, `#zamow/week/flight`) – proponuję `/?pakiet=…&zakres=…#zamow`. Alternatywa: osobna strona `/zamow` (noindex). Do decyzji – wpływa na SEO strony głównej (parametry → canonical bez query).
22. ℹ️ Stan formularza między krokami – czy zapisywać szkic (sessionStorage) przy odświeżeniu strony / powrocie ze Stripe po anulowaniu? Projekt nie przewiduje ekranu „płatność anulowana / nieudana”.

### Treści i SEO

23. ⛔ **47 placeholderów `[UZUPEŁNIJ]`** (lista w `design/seo-content.md`) + dane firmy w stopce, `/o-mnie` (imię, opis, zdjęcie, NIP), opinie (3 × treść/imię/wyjazd), FAQ (zasady weekendów, liczba rund poprawek, ważność vouchera), koszty orientacyjne na 13 landingach. Treści prawne (regulamin, prywatność, cookies) są w całości „[Treść do uzupełnienia]”, „Ostatnia aktualizacja: [data]”.
24. ⚠️ **Liczba rund poprawek** – w danych pakietów (`feats`) jest „1 runda poprawek” (city) i „2 rundy poprawek” (pozostałe), a w FAQ `[UZUPEŁNIJ: liczba]`. Które źródło obowiązuje?
25. ⚠️ **Opinie „z Google”** – brak prawdziwych opinii. Statyczne wpisy czy integracja z Google Places API? Do czasu prawdziwych opinii sekcja ukryta? (Nie publikujemy wymyślonych opinii i nie dodajemy `AggregateRating`.)
26. ⚠️ **Meta description stron prawnych i ekranu po płatności** – w projekcie użyto opisu strony głównej (duplikat). Dla stron prawnych potrzebne własne opisy (strony prawne są indeksowane) – czy mogę je zaproponować, czy dostarczysz?
27. ⚠️ **Strona główna nie ma H1 w `seo-content.md`** („—”), ale w `.dc.html` H1 istnieje: „Indywidualny plan podróży – Ty tylko się pakujesz”. Przyjmuję wersję z HTML.
28. ℹ️ Na `/cennik` drugie CTA (domyślne) to „Zobacz cennik” → `/cennik`, czyli link do samej siebie. Ukryć na tej stronie?
29. ℹ️ Domena kanoniczna – zakładam `https://asystentwpodrozy.pl` (z adresu e-mail).
30. ℹ️ Nagłówki kolumn stopki i eyebrow są tekstem (`span`), nie nagłówkami – zostawiam tak (nie zaburzają hierarchii H1–H3).

### Zdjęcia i grafika

31. ⛔ **15 zdjęć jest uciętych** (limit pobierania 192 KiB): clearsea, coconut, florence, golden, harbor, manarola, palm, portofino, positano, rialto, scooter, seashore, sunset, tuscany, venicetw – trzeba pobrać ręcznie z Claude Design. Dotyczy m.in. wszystkich zdjęć hero.
32. ⚠️ **11 landingów kierunków bez zdjęcia** (Hiszpania, Portugalia, Madera, Grecja, Chorwacja, Wyspy Kanaryjskie, Islandia, Japonia, Tajlandia, Bali, Mauritius) + `/o-mnie` i `/faq`. Projekt pokazuje placeholder z podpisem „Zdjęcie · {alt}” – czy tak publikujemy, czy czekamy na zdjęcia? Źródło i licencja zdjęć?
33. ℹ️ Logo – `Logo.dc.html` pokazuje 3 propozycje; wybrana i użyta na stronie jest „Pinezka z trasą”. Brak pliku SVG logotypu do eksportu (jest tylko `favicon.svg`); odtworzę z inline SVG z nagłówka. Brak obrazu Open Graph – proponuję wygenerować (`opengraph-image.tsx`) z logo i kolorów marki.
34. ℹ️ Slajdy hero autoodtwarzają się (Ken Burns + przejścia). Wymagania: przycisk pauzy jest w projekcie (WCAG 2.2.2 – OK); przy `prefers-reduced-motion` pokazujemy statyczny pierwszy kadr. Pierwszy slajd jako obraz LCP z `priority`.

### Dostępność (WCAG AA) – kontrasty z projektu

Policzone skryptem dla par użytych w projekcie. Tekst podstawowy i CTA przechodzą (np. biały na `#BF4D33` 4.86:1, `#66717C` na `#FBF7F0` 4.66:1, `#7A5C30` na `#FBF7F0` 5.78:1). Problemy:

35. ⚠️ „—” w tabeli zakresów (`#C9BCA5` na białym) – 1.87:1. To informacja („brak w zakresie”), więc jako element graficzny potrzebuje ≥ 3:1. Propozycja: użyć `ink-500` `#66717C` + tekst dla czytników („nie”). Wymaga zmiany koloru względem projektu – do akceptacji.
36. ⚠️ Gwiazdki opinii `#D39A2C` na białym – 2.49:1. Jeśli niosą informację (ocena), potrzebny tekst alternatywny („5 na 5”) – wtedy kolor może zostać jako dekoracja.
37. ℹ️ Przycisk płatności w stanie ładowania (biały na `#C98270`) – 3.04:1; stan wyłączony jest zwolniony z wymogu, ale tekst „Przetwarzam płatność…” warto ogłosić przez `aria-live`.
38. ℹ️ Chipy, kafle i checkboxy w prototypie to `<button>` – w implementacji: `toggle-group`/`checkbox`/`radio-group` z poprawnymi rolami, `aria-pressed`/`aria-checked`, etykietami grup (`fieldset` + `legend`) i komunikatami błędów powiązanymi `aria-describedby`.
39. ℹ️ Zasada „bez badge/pigułek nad nagłówkami” – w projekcie nad H2 są eyebrow jako zwykły tekst kapitalikami (`#7A5C30`), bez tła i ramki, oraz etykieta „Najczęściej wybierany” w karcie ceny. Traktuję je jako tekst, nie pigułki – do potwierdzenia. Pigułki z linkami („Zobacz też”, kierunki) są pod nagłówkami, nie nad nimi.

### Zakres techniczny ze stacku bez odpowiednika w projekcie

40. ⛔ **Better Auth** – w projekcie nie ma logowania, konta klienta ani panelu administracyjnego. Do czego ma służyć? (Panel admina do zamówień, wycen, kodów rabatowych i voucherów? Konto klienta z historią planów?) Bez decyzji pomijam `auth` i tabele użytkowników.
41. ⛔ **Resend + React Email** – brak projektów e-maili. Potrzebne co najmniej: potwierdzenie zamówienia z dowodem płatności, przyjęcie zgłoszenia firmowego, voucher. Czy plan PDF jest wysyłany z aplikacji, czy ręcznie z Twojej skrzynki? Adres nadawcy?
42. ⛔ **@react-pdf/renderer** – co generuje aplikacja? Przykładowe plany są gotowe (`design/pdf-samples/`). Możliwości: (a) PDF vouchera, (b) faktura, (c) generator planów z panelu admina na bazie `PlanPelny`/`PlanLotNocleg`. Od tego zależy, czy szablony planów przenosimy do `@react-pdf`.
43. ⚠️ **Cookies – analityczne i marketingowe**: jakie narzędzia (GA4, Meta Pixel, inne)? Bez nich baner jest zbędny poza niezbędnymi cookies; z nimi potrzebny Consent Mode i ładowanie skryptów dopiero po zgodzie.
44. ℹ️ Przykładowy plan: CTA „Pobierz przykładowy plan (PDF)” otwiera w projekcie modal z dokumentem HTML. Proponuję: modal z podglądem + link do pobrania prawdziwego PDF (`public/przyklady/`). Do potwierdzenia.
45. ℹ️ Social media w stopce (Instagram, TikTok, Facebook) – brak adresów profili.
