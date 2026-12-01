# Mapa podstron i SEO – Asystent w Podróży

Źródło: `design/Strona glowna.dc.html` (aktualna wersja; `Strona glowna v1.dc.html` traktuję jako archiwalną), `design/tresci-uslugi.js`, `design/tresci-kierunki.js`, `design/tresci-rodzaje.js`, `design/seo-content.md`, `design/PlanPelny.dc.html`, `design/PlanLotNocleg.dc.html`, `design/Widoki mobile i stany.dc.html`.

**Treści i nagłówki SEO (title, description, H1, H2, H3, leady, CTA, alt) są przepisane 1:1 z projektu i są ostateczne – nie zmieniamy ich.** Część stron usług, kierunków i rodzajów (33 podstrony) została wygenerowana skryptem bezpośrednio z obiektów `window.AWP_PAGES`, więc teksty zgadzają się znak w znak. W nawiasie przy title/description jest liczba znaków.

## Konwencje

| Projekt (prototyp)                                                                            | Produkcja (Next.js App Router)                                                            |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `#/cennik`, `?p=cennik` (hash routing)                                                        | `/cennik` – prawdziwe ścieżki, SSG                                                        |
| `#zamow`, `#cennik`, `#opinie`, `#faq`, `#kontakt`, `#przyklad`, `#rodzaje`, `#jak-to-dziala` | kotwice sekcji strony głównej: `/#zamow` itd. (z podstron: link do `/#…`)                 |
| `#zamow/city/full` (wybór pakietu i zakresu)                                                  | `/?pakiet=city&zakres=full#zamow` (propozycja – patrz `docs/architektura.md`, „Niejasne”) |
| `#regulamin`, `#prywatnosc`, `#cookies` (widok w SPA)                                         | `/regulamin`, `/polityka-prywatnosci`, `/polityka-cookies`                                |
| `#plan-pelny`, `#plan-lot-nocleg` (pełnoekranowy modal z dokumentem)                          | modal z podglądem + plik PDF do pobrania (propozycja)                                     |
| `?view=thanks`                                                                                | `/zamowienie/potwierdzenie?session_id=…` (noindex)                                        |
| dowolny nieznany slug                                                                         | `not-found.tsx` (404)                                                                     |

- Domena kanoniczna: `https://asystentwpodrozy.pl` (wywnioskowana z adresu `kontakt@asystentwpodrozy.pl` – do potwierdzenia). Bez końcowego ukośnika.
- `lang="pl"`, `og:locale=pl_PL`. Każda indeksowana strona: `<link rel="canonical">`, Open Graph (title/description = meta), obraz OG = obraz hero strony.
- Indeksowane: strona główna + 33 podstrony treściowe + 3 strony prawne. `noindex`: potwierdzenie zamówienia, 404.
- Szablon title: `{tytuł} | Asystent w Podróży` – w projekcie title są pełne, więc w `metadata` podajemy je dosłownie (bez `title.template`).

## Liczba stron

| Typ                      | Liczba | Adresy                                                                                                                                                                                                                              |
| ------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Strona główna            | 1      | `/`                                                                                                                                                                                                                                 |
| Strony usług             | 13     | `/cennik`, `/jak-to-dziala`, `/pakiety`, `/pakiety/city-break`, `/pakiety/tydzien`, `/pakiety/2-tygodnie`, `/pakiety/sprawdzenie-planu`, `/podroz-poslubna`, `/vouchery`, `/wyjazd-firmowy`, `/przykladowy-plan`, `/o-mnie`, `/faq` |
| Kierunki                 | 1 + 13 | `/kierunki`, `/kierunki/{wlochy, hiszpania, portugalia, madera, grecja, chorwacja, wyspy-kanaryjskie, islandia, japonia, tajlandia, bali, malediwy, mauritius}`                                                                     |
| Rodzaje wyjazdów         | 1 + 5  | `/rodzaje`, `/rodzaje/{podroz-z-dziecmi, roadtrip, podroz-solo, dlugi-weekend, tani-wyjazd}`                                                                                                                                        |
| Prawne                   | 3      | `/regulamin`, `/polityka-prywatnosci`, `/polityka-cookies`                                                                                                                                                                          |
| Transakcyjne / systemowe | 2      | `/zamowienie/potwierdzenie` (noindex), 404 (noindex)                                                                                                                                                                                |

---

## Elementy globalne (na każdej stronie)

### Nagłówek (`SiteHeader`, sticky, wys. 72 px, tło `cream`, dolna linia `line-header`)

- Logo (pinezka z trasą + „Asystent / _w_ Podróży”) → `/`, `aria-label="Asystent w Podróży – strona główna"`.
- Desktop (≥ 1080 px): nawigacja – Jak to działa (`/jak-to-dziala`), Cennik (`/cennik`), Przykładowy plan (`/przykladowy-plan`), Opinie (`/#opinie`), FAQ (`/faq`), Kontakt (`/#kontakt`) + przycisk CTA „Zamów plan” (`/#zamow`).
- Mobile (< 1080 px): przycisk „Zamów plan” + przycisk menu (ikona hamburger/X, `aria-label="Menu"`) → rozwijane menu pełnej szerokości z tymi samymi 6 linkami.
- Komponenty: `Logo`, `MainNav`, `MobileMenu` (shadcn `Sheet` lub własny disclosure), `Button` (wariant `cta`).

### Stopka (`SiteFooter`, `id="kontakt"`, tło `navy-900`)

- Kolumna marki: logo (wersja na ciemne tło) + „Asystent w Podróży nie jest organizatorem turystyki – przygotowuję plan, rezerwacje dokonujesz samodzielnie.”
- **Kontakt:** `kontakt@asystentwpodrozy.pl` (mailto), „Odpowiadam pon.–pt., 9:00–18:00”.
- **Dane firmy:** [Nazwa firmy], [ul. Przykładowa 1, 00-000 Miasto], NIP: [000-000-00-00] – placeholdery.
- **Usługi:** Cennik, Jak to działa, Pakiety, Przykładowy plan, Podróż poślubna, Vouchery, Wyjazd firmowy, O mnie, FAQ.
- **Kierunki:** Włochy, Hiszpania, Portugalia, Madera, Grecja, Chorwacja, Wyspy Kanaryjskie, Islandia, Japonia, Tajlandia, Bali, Malediwy, Mauritius.
- **Rodzaje wyjazdów:** Podróż z dziećmi, Roadtrip, Podróż solo, Długi weekend, Tani wyjazd.
- **Informacje:** Regulamin, Polityka prywatności, Cookies.
- **Social media:** Instagram, TikTok, Facebook (ikony 44×44, `aria-label`; adresy do uzupełnienia).
- Pasek dolny: „© 2026 Asystent w Podróży” · „Sprzedawca zwolniony z VAT”.
- Nagłówki kolumn to `<span>` (nie H2/H3) – w produkcji zostawiamy jako tekst, bez wpływu na hierarchię nagłówków.

### Pozostałe elementy globalne

- **Baner cookies** (`CookieBanner`, `role="dialog"`, `aria-label="Pliki cookies"`): tytuł „Pliki cookies”, tekst z linkiem do polityki cookies, ustawienia (Niezbędne – zawsze aktywne, Analityczne, Marketingowe – przełączniki), przyciski „Akceptuję wszystkie” / „Tylko niezbędne” (po rozwinięciu „Zapisz wybór”), link „Ustawienia” / „Ukryj ustawienia”. Zapis zgody (w prototypie `localStorage` `awp-cookies`).
- **Pływający przycisk „Zamów plan”** (`FloatingOrderButton`) – tylko mobile, tylko strona główna, po przewinięciu > 560 px, ukryty gdy formularz jest w widoku, otwarte menu lub baner cookies.
- **Modal przykładowego planu** (`SamplePlanDialog`, `role="dialog"`): tytuł „Przykładowy plan · Pełny plan dzień po dniu” lub „Przykładowy plan · Lot + nocleg”, przycisk „Zamknij ✕”, w środku dokument (`PlanPelny` 10 stron / `PlanLotNocleg` 4 strony).
- **Animacja „reveal”** (`data-reveal`) – wjazd elementów przy przewijaniu; w produkcji z obsługą `prefers-reduced-motion`.

---

## `/` – strona główna

- **Meta title** (53): Indywidualny plan podróży w 24 h | Asystent w Podróży
- **Meta description** (144): Indywidualny plan podróży na zamówienie: loty, noclegi, atrakcje i kosztorys w PDF z linkami. Plan w 24 h, płatność online, od 149 zł za wyjazd.
- **Fraza główna:** indywidualny plan podróży · **dodatkowe:** plan podróży na zamówienie; asystent podróży online; planowanie podróży usługa
- **H1:** Indywidualny plan podróży – _Ty tylko się pakujesz_ (druga część w `<em>`)
- **JSON-LD (propozycja):** `Organization` / `ProfessionalService` (nazwa, e-mail, logo, `areaServed: PL`), `WebSite`, `FAQPage` (5 pytań z sekcji FAQ), `Service` + `OfferCatalog` (pakiety). Bez `AggregateRating`, dopóki nie ma prawdziwych opinii.

### Sekcje (kolejność z projektu)

1. **Hero** (`#top`) – `HeroSlideshow` (5 zdjęć: positano „Positano, Włochy”, scooter „Rzym, Włochy”, palm „Tropikalna plaża”, tuscany „Toskania, Włochy”, venicetw „Wenecja, Włochy”; efekt Ken Burns 6 s, przejście 1,6 s, animowana trasa samolotu SVG, kontrolka pauza/odtwarzanie + licznik „01 / 05” + paski postępu klikalne), nakładka gradientowa granatu (desktop poziomo, mobile pionowo).
   - H1 (jw.).
   - Lead: „Indywidualny plan podróży przygotowuję w ciągu 24 godzin od płatności: loty, noclegi, atrakcje i kosztorys w jednym PDF z klikalnymi linkami. Rezerwujesz sam, bez marży pośrednika. Od 149 zł za cały wyjazd do 4 osób.”
   - CTA: „Zamów plan podróży →” (`/#zamow`), „Zobacz cennik” (`/#cennik`).
   - Link: „Nie potrzebujesz planu na każdą godzinę? **Wybierz samą organizację lotu i noclegu – od 149 zł**” → przełącza cennik na zakres „Lot + nocleg” i przewija do `#cennik`.
   - Pasek korzyści (`TrustBar`, 3 pozycje z ikonami): „Plan PDF w 24 godziny” – „Liczę od płatności i kompletnego formularza.”; „Płatność od razu online” – „BLIK, karta, Przelewy24, Apple Pay lub Google Pay.”; „Cena za wyjazd, nie za osobę” – „Jedna cena za cały wyjazd do 4 osób.”
2. **Jak to działa** (`#jak-to-dziala`, tło białe) – eyebrow „Jak to działa”, **H2:** „Jak zamówić plan podróży: trzy kroki po Twojej stronie”, opis z linkiem „Cały proces krok po kroku” → `/jak-to-dziala`.
   - `ProcessSteps` – 5 kroków z ilustracjami UI (01 Wybierasz pakiet, 02 Wypełniasz formularz w 3 krokach, 03 Płacisz od razu na stronie, 04 Wysyłam plan w ciągu 24 h, 05 Rezerwujesz sam z linków w PDF).
   - `DifferenceBand` (granatowy panel) – eyebrow „Na czym polega różnica”, **H3:** „Jedna płatność na starcie, _cena za cały wyjazd do 4 osób_”; porównanie „Zwykle” (Formularz → Mail → Link do płatności → Plan wstępny → ~~Druga płatność~~) vs „U mnie” (Pakiet → Formularz → Płatność → Gotowy plan).
3. **Rodzaje wyjazdów** (`#rodzaje`) – eyebrow „Rodzaje wyjazdów”, **H2:** „Plan podróży na zamówienie – dla par, rodzin, solo i firm”, opis z linkiem „rodzaje wyjazdów” → `/rodzaje`.
   - `TripTypeTiles` – 8 kafli 3:4 ze zdjęciem (Wakacje, City break, Podróż poślubna, Wyjazd firmowy / integracja, Wyjazd rodzinny z dziećmi, Romantyczny weekend, Podróż solo, Wyjazd ze znajomymi) + „Zaplanuj →”. Klik ustawia „Rodzaj wyjazdu” w formularzu i przewija do formularza.
   - `FlightOnlyBanner` – „Nie potrzebujesz planu na każdą godzinę? Wybierz samą organizację lotu i noclegu – od 149 zł” + „Zobacz wariant”.
4. **Cennik** (`#cennik`, tło białe) – eyebrow „Cennik”, **H2:** „Ile kosztuje zaplanowanie podróży”, opis z linkiem „Pełny cennik w tabeli” → `/cennik`.
   - `ScopeSwitch` – „Wybierz zakres planu”, segmentowany przełącznik (`role="tablist"`) 3 zakresów: Lot + nocleg / Lot + nocleg + propozycje / Pełny plan (domyślnie Pełny plan) + opis zakresu.
   - `PriceCards` – 4 karty długości: City break (do 4 dni), Tydzień (5–8 dni, „Najczęściej wybierany”, wyróżniona granatem), Dłuższa podróż (9–14 dni), Podróż poślubna / premium (do 14 dni, „od”); cena zależna od zakresu, „{zakres} · za cały wyjazd”, przycisk „Wybieram”.
   - `ScopeComparisonTable` – „Co dostajesz” × 3 zakresy, 9 wierszy (✓ / —), aktywna kolumna podświetlona; ostatni wiersz: „Zobacz przykład ↗” (Lot + nocleg) i „Pobierz przykładowy PDF ↗” (Pełny plan).
   - `OtherPackages` – Sprawdzenie Twojego planu (79 zł, „Wybieram”) i Wyjazd firmowy (od 890 zł, „Poproś o wycenę”).
   - Notka: „Cena za cały wyjazd do 4 osób · Sprzedawca zwolniony z VAT”.
   - `VoucherPromo` – eyebrow „Pomysł na prezent”, **H3:** „Voucher prezentowy”, opis, „Kup voucher” → `/vouchery`, „od 349 zł”, grafika karty vouchera („Plan podróży dla _Ani i Tomka_”, „AWP-XXXX-XXXX”, „349 zł”).
5. **Formularz zamówienia** (`#zamow`, tło `sand-100`) – eyebrow „Zamówienie”, **H2:** „Zamów plan podróży”, lead „Trzy kroki, ok. 5 minut. Płacisz od razu, a gotowy plan PDF wysyłam w ciągu 24 godzin od płatności i kompletnego formularza.” – szczegóły niżej.
6. **Przykładowy plan** (`#przyklad`, tło białe) – eyebrow „Przykładowy plan”, **H2:** „Jak wygląda plan podróży – przykładowy PDF”, opis, lista 4 cech (Plan dzień po dniu, Linki do Google Maps, Noclegi i loty z linkami, Kosztorys całego wyjazdu), przyciski „Pobierz przykładowy plan (PDF)” i „Zobacz przykład: lot + nocleg”; `TabletPreview` – przewijalny podgląd `PlanPelny` w ramce tabletu + „Przewiń dokument w podglądzie · 10 stron”.
7. **Porównanie** (`#dlaczego`, tło `navy-800`) – eyebrow „Dlaczego ja”, **H2:** „Asystent podróży online, biuro czy planowanie samemu?”; `ComparisonTable` (kolumny: Asystent w Podróży – wyróżniona, Biuro podróży, Planowanie samemu; wiersze: Cena, Elastyczność, Twój czas, Wsparcie, Rezerwacje), przewijana poziomo na mobile.
8. **Opinie** (`#opinie`) – eyebrow „Opinie”, **H2:** „Opinie klientów z Google”, plakietka „Opinie Google ★★★★★”; `ReviewCards` – 3 karty (zdjęcie 16:9, gwiazdki, cytat, imię, „kierunek · długość”). **Treści opinii to placeholdery `[UZUPEŁNIJ]`.**
9. **FAQ** (`#faq`, tło białe) – eyebrow „FAQ”, **H2:** „Pytania o plan podróży na zamówienie”, „Nie ma tu Twojego pytania? Napisz na kontakt@asystentwpodrozy.pl – odpowiem. Wszystkie pytania” (→ `/faq`); `FaqAccordion` – 5 pytań (Czym różnisz się od biura podróży? / Czy rezerwujesz loty i hotele? / Ile kosztuje plan i od czego zależy cena? / Jak szybko dostanę plan i co, jeśli zamówię w weekend? / Czy mogę poprosić o poprawki?), jedno otwarte naraz, pierwsze domyślnie otwarte.
10. **CTA końcowe** – `CtaSlideshow` (golden, sunset, seashore; 7 s) z nakładką, ikona samolotu, **H2:** „Gdzie lecimy?”, „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF dostaniesz w ciągu 24 godzin.”, przycisk „Zamów plan →” (`/#zamow`).

### Formularz zamówienia – 3 kroki (`OrderForm`, `#formularz`)

Wspólne: nagłówek „Krok {n} z 3” + podpowiedź kroku, pasek postępu 3 segmentów z etykietami (Kierunek i termin / Wy i Wasz styl / Pakiet i zgody; ukończone kroki – zielona kropka ✓), stopka formularza: „← Wstecz”, „Cały formularz zajmie Ci ok. 5 minut.” (krok 1), „Dalej →” (kroki 1–2), w kroku 3 przycisk płatności. Walidacja po kliknięciu „Dalej”, błędy pod polami (kolor `danger`), stan focus z obwódką 4 px.

**Krok 1 – H3 „Kierunek i termin”** („Dokąd i kiedy jedziesz? Możesz zaznaczyć kilka kierunków.”)

- Chipy kierunków (multi, 17): Włochy, Hiszpania, Portugalia, Grecja, Chorwacja, Francja, Islandia, Turcja, Egipt, Maroko, Tajlandia, Bali, Japonia, Malediwy, Zanzibar, USA, Meksyk.
- Chipy specjalne (przerywana ramka): „Inny – wpiszę sam” → pole „Wpisz kierunek”; „Nie wiem – zaproponuj mi” → pole „Opisz, czego szukasz”.
- Termin: przełącznik „Konkretne daty” (Wylot, Powrót – `type=date`) / „Elastyczne daty” (select „Przybliżony miesiąc wyjazdu”).
- Długość wyjazdu (single): do 4 dni, 5–8 dni, 9–14 dni, ponad 14 dni.
- Błędy: brak kierunku (alert `role="alert"`), brak tekstu „Inny”/„Nie wiem”, brak daty wylotu, powrót przed wylotem, brak miesiąca, brak długości.

**Krok 2 – H3 „Wy i Wasz styl”** („Kierunek: {lista}”)

- Rodzaj wyjazdu (single, 9): Wakacje, City break, Podróż poślubna, Wyjazd firmowy, Rodzinny z dziećmi, Romantyczny, Solo, Ze znajomymi, Inny.
- Zakres planu (`#zakres`, „Ile mam dla Ciebie przygotować?”) – 3 karty z ikoną, opisem i „od {cena city}”.
- Po wyborze zakresu: panel „Nocleg i wyżywienie” – Wyżywienie (Bez wyżywienia, Śniadania, HB, All inclusive, Bez znaczenia), Rodzaj noclegu – multi (Hotel, Apartament, Pensjonat, Resort), Standard (3★, 4★, 5★), Lokalizacja – opcjonalnie, multi (Blisko plaży, W centrum).
- Tylko „Pełny plan”: panel „Plan zwiedzania” – Tempo (Spokojne, Umiarkowane, Intensywne), Zainteresowania – multi (Zabytki, Natura, Plaże, Jedzenie, Nocne życie, Zakupy, Atrakcje dla dzieci).
- Liczniki: Dorośli (od 18 lat, 1–12, domyślnie 2), Dzieci (do 17 lat, 0–10). Powyżej 4 osób komunikat o indywidualnej wycenie.
- Orientacyjny budżet na cały wyjazd – suwak 1 000–40 000+ zł, krok 500 zł, domyślnie 8 000 zł.
- Miasto wylotu (wymagane), Dodatkowe uwagi (opcjonalne).
- Błędy: brak rodzaju, brak zakresu, brak miasta.

**Krok 3 – H3 „Pakiet, podsumowanie i zgody”** („{kierunki} · {rodzaj} · {osoby}”)

- Karta pakietu (granatowa): „Proponuję na podstawie Twoich odpowiedzi” / „Wybrany pakiet”, nazwa, „{długość} · {zakres}”, cena, przycisk „Zmień” → lista 6 pakietów (radio).
- Dane kontaktowe: Imię, E-mail, Telefon (wszystkie wymagane); checkbox „Potrzebuję faktury (np. wyjazd firmowy)” → Nazwa firmy, NIP (10 cyfr), Adres firmy. Dla „Wyjazd firmowy” faktura zaznaczana automatycznie.
- Kod rabatowy lub voucher + „Zastosuj” (komunikat sukcesu/błędu).
- Metoda płatności (bez wyjazdu firmowego): BLIK, Karta, Przelewy24, Apple Pay, Google Pay.
- Zgody (wymagane *): akceptacja Regulaminu; żądanie rozpoczęcia usługi przed upływem terminu odstąpienia (z wyjaśnieniem); zapoznanie z Polityką prywatności.
- `OrderSummary` (`#podsumowanie`): pakiet, rabat, „Do zapłaty” / „Wycena”, notka (VAT, cena za wyjazd).
- Przycisk: „Zapłać i wyślij zgłoszenie” / „Wyślij zgłoszenie do wyceny” (firmowy); stan ładowania: „Przetwarzam płatność…” + nakładka „Łączę z bramką płatności…” / „To potrwa kilka sekund. Nie zamykaj i nie odświeżaj tej strony.”; pod przyciskiem logotypy metod płatności.

Pakiety i ceny (zł → w bazie grosze): Sprawdzenie Twojego planu 79; City break 149 / 249 / 349; Tydzień 249 / 449 / 649; Dłuższa podróż 349 / 690 / 990; Podróż poślubna / premium od 449 / 890 / 1290; Wyjazd firmowy od 890 (wycena). Zakresy: Lot + nocleg / Lot + nocleg + propozycje / Pełny plan dzień po dniu.

---

## `/zamowienie/potwierdzenie` – ekran po płatności (noindex)

- **Meta title:** Płatność przyjęta | Asystent w Podróży
- **Meta description:** w projekcie = opis strony głównej (strona noindex, bez znaczenia SEO).
- **H1:** „Płatność przyjęta – plan dostaniesz do {dzień tygodnia, data, godzina}” / dla firm: „Zgłoszenie przyjęte – wycenę dostaniesz do {…}”.
- Sekcje: ikona sukcesu, „Zamówienie nr {AWP-XXXX-XXXX}”, lead „Plan PDF z klikalnymi linkami wyślę na **{e-mail}**. Jeśli w formularzu czegoś zabraknie, napiszę z jednym pytaniem – wtedy 24 godziny liczę od Twojej odpowiedzi. Sprawdź też folder SPAM.” (firmy: „Wycenę i zakres wyślę na”); `OrderFacts` (Pakiet, Kierunek, Zapłacono / Wycena); `NextStepsTimeline` – „Co dalej” (Teraz · potwierdzenie na e-mail → Jeśli czegoś brakuje · jedno pytanie mailem → Do {termin} · gotowy plan PDF → Poprawki i pytania); `SamplePlanLink` – „Tak będzie wyglądał Twój plan” (wariant zależny od zakresu); przycisk „Wróć na stronę główną”.
- Dane pochodzą z zamówienia w bazie (status potwierdzony webhookiem), nie z parametrów URL.

## Strony prawne (`LegalPage`)

Wspólne: link „← Strona główna”, H1, „Ostatnia aktualizacja: [data]”, sekcje z H2 (Figtree 19 px), treść **[do uzupełnienia]**. Meta description w projekcie = opis strony głównej (do ustalenia – patrz „Niejasne”). JSON-LD: `BreadcrumbList`.

| URL                     | Meta title                                 | H1                   | H2                                                                                                                                               |
| ----------------------- | ------------------------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/regulamin`            | Regulamin \| Asystent w Podróży            | Regulamin            | §1. Postanowienia ogólne · §2. Zakres usługi · §3. Zamówienie i płatność · §4. Realizacja i poprawki · §5. Odstąpienie od umowy · §6. Reklamacje |
| `/polityka-prywatnosci` | Polityka prywatności \| Asystent w Podróży | Polityka prywatności | Administrator danych · Zakres i cel przetwarzania · Okres przechowywania danych · Twoje prawa · Kontakt w sprawie danych                         |
| `/polityka-cookies`     | Polityka cookies \| Asystent w Podróży     | Polityka cookies     | Czym są pliki cookies · Jakich cookies używam · Jak zmienić zgodę                                                                                |

## 404 (`not-found.tsx`, noindex)

- **Meta title:** Nie ma takiej strony (404) | Asystent w Podróży
- **Meta description:** Ta strona nie istnieje albo zmieniła adres. Sprawdź cennik, przykładowy plan lub kierunki i zamów indywidualny plan podróży w 24 h.
- Duże „404” (dekoracyjne), **H1:** „Nie ma takiej strony”, tekst „Ta strona nie istnieje albo zmieniła adres. Sprawdź, czy link jest poprawny, albo zacznij od jednej z tych stron.”, linki-pigułki: Cennik, Jak to działa, Przykładowy plan, Kierunki, FAQ; przycisk „Wróć na stronę główną”.

## Dokumenty przykładowego planu (PDF)

| Dokument                                                                                | Strony  | Nagłówki                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pełny plan dzień po dniu (`PlanPelny`) – Portugalia, Lizbona i Algarve, 7 dni, maj 2027 | 10 (A4) | 01 Strona tytułowa (H1 „Portugalia”), 02 Twoja podróż w skrócie, 03 Połączenia lotnicze, 04 Gdzie śpisz, 05 Jak się poruszasz, 06–08 Dni 1–6 (Lizbona, Algarve), 09 Ile wydasz, 10 Checklista + Kontakt i wsparcie |
| Lot + nocleg (`PlanLotNocleg`) – Portugalia, 4 noce, czerwiec 2027                      | 4 (A4)  | 01 Strona tytułowa, 02 Połączenia lotnicze, 03 Gdzie śpisz, 04 Ile wydasz + Kontakt i wsparcie                                                                                                                     |

Gotowe pliki: `design/pdf-samples/PlanPelny.pdf`, `design/pdf-samples/PlanLotNocleg.pdf`.

---

## Podstrony treściowe – wspólny szablon (`ContentPage`)

Każda z 33 stron poniżej używa tego samego układu z projektu:

1. `PageHero` (tło `cream`): `Breadcrumbs` (`nav aria-label="Ścieżka nawigacji"`, ostatni element `aria-current="page"`), H1, lead, CTA główne (koral) + CTA drugie (obrys; domyślnie „Zobacz cennik” → `/cennik`), `HeroFigure` 4:3 (zdjęcie lub placeholder z podpisem „Zdjęcie · {alt}”).
2. `ContentSection` × n (tła naprzemiennie biały / `cream`): H2 + akapity, opcjonalnie `DataTable` (nagłówek granatowy, pierwsza kolumna pogrubiona, przewijanie poziome), `CardGrid` z H3, `BulletList` (koralowe kropki), `LinkPills`.
3. `FaqAccordion` (H2 „Najczęstsze pytania”, na `/faq` „Wszystkie pytania i odpowiedzi”) + „Nie ma tu Twojego pytania? Napisz na kontakt@asystentwpodrozy.pl – odpowiem.”
4. `RelatedLinks` – H2 „Zobacz też”.
5. `EndCta` (tło `navy-800`): H2, akapit, CTA główne.

Pozycja `Komponenty` przy każdej stronie wymienia bloki faktycznie użyte. Linki zewnętrzne otwierane w nowej karcie (`target="_blank" rel="noopener"`).

## Strony usług

### `/cennik`

- **Meta title** (55): Ile kosztuje zaplanowanie podróży? | Asystent w Podróży
- **Meta description** (147): Cennik planu podróży: od 149 zł za cały wyjazd do 4 osób. Tabela długość × zakres, cena za dzień planowania, plan w 24 h. Sprawdź i wybierz pakiet.
- **Fraza główna:** ile kosztuje zaplanowanie podróży · **dodatkowe:** cennik planu podróży; cena planu podróży za dzień
- **H1:** Ile kosztuje zaplanowanie podróży?
- **Breadcrumbs:** Strona główna / Cennik
- **Lead:** Zaplanowanie podróży u mnie kosztuje od 149 do 1290 zł za cały wyjazd do 4 osób. Cena zależy od dwóch rzeczy: długości wyjazdu i zakresu planu. Płacisz raz, przy zamówieniu, a plan dostajesz w ciągu 24 godzin.
- **CTA:** Wybierz pakiet i wypełnij formularz → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/seashore.jpg` – alt: „Wybrzeże z widokiem na morze – ilustracja cennika planów podróży”
- **Sekcje (H2 → H3):**
  1. **H2:** Cennik planu podróży – tabela — akapity: 1; tabela: Długość wyjazdu | Lot + nocleg | Lot + nocleg + propozycje | Pełny plan dzień po dniu, wiersze: 4; lista 3 pkt
  2. **H2:** Co zawiera każdy zakres — linki: Zobacz przykładowy plan PDF → `/przykladowy-plan`
     - H3: Lot + nocleg
     - H3: Lot + nocleg + propozycje
     - H3: Pełny plan dzień po dniu
  3. **H2:** Pakiety z osobną ceną — linki: Sprawdzenie planu podróży → `/pakiety/sprawdzenie-planu`; Wyjazd firmowy → `/wyjazd-firmowy`; Vouchery → `/vouchery`
     - H3: Sprawdzenie Twojego planu – 79 zł
     - H3: Wyjazd firmowy – od 890 zł
     - H3: Voucher prezentowy
  4. **H2:** Od czego zależy cena — akapity: 2
  5. **H2:** Najczęstsze pytania — FAQ (3):
     - Czy cena zależy od liczby osób?
     - Czy w cenie są bilety i hotele?
     - Czy wystawiasz fakturę?
  6. **H2:** Zobacz też — Jak zamówić plan podróży → `/jak-to-dziala`; Plan city breaku → `/pakiety/city-break`; Plan wyjazdu na tydzień → `/pakiety/tydzien`; Plan podróży na 2 tygodnie → `/pakiety/2-tygodnie`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, DataTable, BulletList, LinkPills, CardGrid, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/jak-to-dziala`

- **Meta title** (58): Jak zamówić plan podróży w 24 godziny | Asystent w Podróży
- **Meta description** (148): Jak zamówić plan podróży: wybierasz pakiet, wypełniasz formularz w 5 minut, płacisz online. Plan PDF z linkami dostajesz w 24 h. Zobacz cały proces.
- **Fraza główna:** jak zamówić plan podróży · **dodatkowe:** plan podróży w 24 godziny; zamówienie planu podróży online
- **H1:** Jak zamówić plan podróży
- **Breadcrumbs:** Strona główna / Jak to działa
- **Lead:** Plan podróży zamawiasz w trzech krokach: wybierasz pakiet, wypełniasz formularz i płacisz online. Gotowy plan wysyłam mailem jako PDF w ciągu 24 godzin od płatności i kompletnego formularza.
- **CTA:** Wybierz pakiet i wypełnij formularz – to ok. 5 minut → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/golden.jpg` – alt: „Zachód słońca nad oceanem – ilustracja procesu zamawiania planu podróży”
- **Sekcje (H2 → H3):**
  1. **H2:** Trzy kroki po Twojej stronie
     - H3: 1. Wybierasz pakiet
     - H3: 2. Wypełniasz formularz
     - H3: 3. Płacisz online
  2. **H2:** Plan podróży w 24 godziny – co robię ja — akapity: 2; lista 3 pkt
  3. **H2:** Co dzieje się po wysyłce planu — akapity: 2
  4. **H2:** Dlaczego plan od człowieka, a nie z AI — akapity: 1; lista 5 pkt
  5. **H2:** Najczęstsze pytania — FAQ (3):
     - Jak szybko dostanę plan?
     - Co, jeśli zamówię w weekend?
     - Czy rezerwujesz loty i hotele?
  6. **H2:** Zobacz też — Cennik planu podróży → `/cennik`; Przykładowy plan PDF → `/przykladowy-plan`; Wszystkie pytania → `/faq`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/pakiety`

- **Meta title** (55): Pakiety planów podróży – od 149 zł | Asystent w Podróży
- **Meta description** (148): Pakiety planów podróży: city break, tydzień, 2 tygodnie, podróż poślubna, sprawdzenie planu i wyjazd firmowy. Jawne ceny, plan w 24 h. Wybierz swój.
- **Fraza główna:** pakiety planów podróży · **dodatkowe:** plan podróży na zamówienie cena
- **H1:** Pakiety planów podróży
- **Breadcrumbs:** Strona główna / Pakiety
- **Lead:** Każdy pakiet to indywidualny plan podróży z jawną ceną za cały wyjazd do 4 osób. Wybierz długość wyjazdu, a w formularzu zdecydujesz, jak szczegółowy ma być plan.
- **CTA:** Wybierz pakiet i wypełnij formularz → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/clearsea.jpg` – alt: „Turkusowe morze przy plaży – ilustracja pakietów planów podróży”
- **Sekcje (H2 → H3):**
  1. **H2:** Pakiety według długości wyjazdu — linki: Plan city breaku → `/pakiety/city-break`; Plan wyjazdu na tydzień → `/pakiety/tydzien`; Plan podróży na 2 tygodnie → `/pakiety/2-tygodnie`; Plan podróży poślubnej → `/podroz-poslubna`
     - H3: City break – do 4 dni
     - H3: Tydzień – 5 do 8 dni
     - H3: Dłuższa podróż – 9 do 14 dni
     - H3: Podróż poślubna – do 14 dni
  2. **H2:** Pakiety specjalne — linki: Sprawdzenie planu podróży → `/pakiety/sprawdzenie-planu`; Organizacja wyjazdu firmowego → `/wyjazd-firmowy`
     - H3: Sprawdzenie Twojego planu – 79 zł
     - H3: Wyjazd firmowy – od 890 zł
  3. **H2:** Zobacz też — Pełny cennik w tabeli → `/cennik`; Vouchery prezentowe → `/vouchery`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, LinkPills, CardGrid, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, Service + Offer

### `/pakiety/city-break`

- **Meta title** (58): Plan city breaku do 4 dni – od 149 zł | Asystent w Podróży
- **Meta description** (146): Plan city breaku na 2–4 dni: loty, nocleg w dobrej lokalizacji i plan zwiedzania z linkami. PDF w 24 h, od 149 zł za cały wyjazd. Zamów w 5 minut.
- **Fraza główna:** plan city breaku · **dodatkowe:** city break plan zwiedzania; plan weekendu w mieście
- **H1:** Plan city breaku – do 4 dni
- **Breadcrumbs:** Strona główna / Pakiety (`/pakiety`) / City break
- **Lead:** Plan city breaku przygotowuję dla wyjazdów do 4 dni: od samego lotu z noclegiem po rozpisany każdy dzień. Kosztuje od 149 do 349 zł za cały wyjazd, a PDF dostajesz w ciągu 24 godzin.
- **CTA:** Zamów plan city breaku → `/?pakiet=city&zakres=full#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/rialto.jpg` – alt: „Most Rialto nad Canal Grande w Wenecji – przykład kierunku na city break”
- **Sekcje (H2 → H3):**
  1. **H2:** Dla kogo jest ten pakiet — akapity: 1
  2. **H2:** Co zawiera każdy zakres — tabela: Zakres | Cena | Co dostajesz, wiersze: 3
  3. **H2:** Czego nie zawiera — lista 3 pkt
  4. **H2:** Czas realizacji — akapity: 1
  5. **H2:** Przykład: Lizbona, 4 dni — akapity: 1; linki: Zobacz przykładowy plan PDF → `/przykladowy-plan`; Długi weekend – gdzie jechać → `/rodzaje/dlugi-weekend`
  6. **H2:** Najczęstsze pytania — FAQ (3):
     - Czy 2 dni to też city break?
     - Czy zaplanujesz dwa miasta w 4 dni?
     - Czy plan zadziała w telefonie?
  7. **H2:** Zobacz też — Cennik planu podróży → `/cennik`; Plan wyjazdu na tydzień → `/pakiety/tydzien`; Kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, DataTable, BulletList, LinkPills, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/pakiety/tydzien`

- **Meta title** (56): Plan wyjazdu na tydzień – od 249 zł | Asystent w Podróży
- **Meta description** (151): Plan wyjazdu na tydzień (5–8 dni): loty, noclegi, propozycje lub pełny plan dzień po dniu. PDF z linkami w 24 h, od 249 zł za cały wyjazd. Zamów teraz.
- **Fraza główna:** plan wyjazdu na tydzień · **dodatkowe:** plan wakacji na tydzień; plan urlopu 7 dni
- **H1:** Plan wyjazdu na tydzień – 5 do 8 dni
- **Breadcrumbs:** Strona główna / Pakiety (`/pakiety`) / Tydzień
- **Lead:** Plan wyjazdu na tydzień obejmuje urlopy od 5 do 8 dni, w jednym lub dwóch miejscach. Kosztuje od 249 do 649 zł za cały wyjazd do 4 osób, a PDF dostajesz w ciągu 24 godzin.
- **CTA:** Zamów plan na tydzień → `/?pakiet=week&zakres=full#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/manarola.jpg` – alt: „Kolorowe domy Manaroli w Cinque Terre nad morzem – przykład tygodniowego wyjazdu”
- **Sekcje (H2 → H3):**
  1. **H2:** Dla kogo jest ten pakiet — akapity: 1
  2. **H2:** Co zawiera każdy zakres — tabela: Zakres | Cena | Co dostajesz, wiersze: 3
  3. **H2:** Czego nie zawiera — lista 3 pkt
  4. **H2:** Czas realizacji — akapity: 1
  5. **H2:** Przykład: Lizbona i Algarve, 7 dni — akapity: 1; linki: Zobacz ten plan jako przykładowy PDF → `/przykladowy-plan`; Portugalia – plan podróży → `/kierunki/portugalia`
  6. **H2:** Najczęstsze pytania — FAQ (3):
     - Czy zaplanujesz dwie bazy noclegowe?
     - Czy pomożesz wybrać kierunek?
     - Co, jeśli wyjazd trwa 9 dni?
  7. **H2:** Zobacz też — Cennik → `/cennik`; Plan city breaku → `/pakiety/city-break`; Plan podróży na 2 tygodnie → `/pakiety/2-tygodnie`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, DataTable, BulletList, LinkPills, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/pakiety/2-tygodnie`

- **Meta title** (59): Plan podróży na 2 tygodnie – od 349 zł | Asystent w Podróży
- **Meta description** (144): Plan podróży na 2 tygodnie (9–14 dni): trasa przez kilka miejsc, noclegi, przejazdy i plan dnia. PDF z linkami w 24 h, od 349 zł za cały wyjazd.
- **Fraza główna:** plan podróży na 2 tygodnie · **dodatkowe:** plan podróży 14 dni; objazdówka na własną rękę plan
- **H1:** Plan podróży na 2 tygodnie – 9 do 14 dni
- **Breadcrumbs:** Strona główna / Pakiety (`/pakiety`) / 2 tygodnie
- **Lead:** Plan podróży na 2 tygodnie przygotowuję dla wyjazdów od 9 do 14 dni: objazdów regionu, kilku baz noclegowych albo podróży z dłuższymi przejazdami. Cena od 349 do 990 zł za cały wyjazd, PDF w ciągu 24 godzin.
- **CTA:** Zamów plan na 2 tygodnie → `/?pakiet=long&zakres=full#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/tuscany.jpg` – alt: „Wzgórza Toskanii z cyprysami – przykład dłuższej podróży z kilkoma bazami”
- **Sekcje (H2 → H3):**
  1. **H2:** Dla kogo jest ten pakiet — akapity: 1
  2. **H2:** Co zawiera każdy zakres — tabela: Zakres | Cena | Co dostajesz, wiersze: 3
  3. **H2:** Czego nie zawiera — lista 3 pkt
  4. **H2:** Czas realizacji — akapity: 1
  5. **H2:** Przykład: Japonia, 12 dni — akapity: 1; linki: Japonia – plan podróży → `/kierunki/japonia`; Roadtrip – plan trasy → `/rodzaje/roadtrip`
  6. **H2:** Najczęstsze pytania — FAQ (3):
     - Ile baz noclegowych zaplanujesz?
     - Czy zaplanujesz trasę autem?
     - Czy pomożesz przy wizie?
  7. **H2:** Zobacz też — Cennik → `/cennik`; Plan wyjazdu na tydzień → `/pakiety/tydzien`; Podróż poślubna → `/podroz-poslubna`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, DataTable, BulletList, LinkPills, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/pakiety/sprawdzenie-planu`

- **Meta title** (54): Sprawdzenie planu podróży – 79 zł | Asystent w Podróży
- **Meta description** (150): Sprawdzenie planu podróży za 79 zł: weryfikuję trasę, przejazdy, godziny otwarcia i noclegi. Lista poprawek w 24 h. Wyślij swój plan i śpij spokojnie.
- **Fraza główna:** sprawdzenie planu podróży · **dodatkowe:** weryfikacja planu podróży; konsultacja planu wyjazdu
- **H1:** Sprawdzenie planu podróży za 79 zł
- **Breadcrumbs:** Strona główna / Pakiety (`/pakiety`) / Sprawdzenie planu
- **Lead:** Sprawdzenie planu podróży to pakiet dla osób, które zaplanowały wyjazd same i chcą, żeby ktoś to przejrzał przed rezerwacją. Za 79 zł sprawdzam trasę, czasy przejazdów i noclegi, a w ciągu 24 godzin odsyłam listę poprawek.
- **CTA:** Zamów sprawdzenie planu → `/?pakiet=check#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/colosseum.jpg` – alt: „Koloseum w Rzymie – przykład miejsca, które warto sprawdzić w planie”
- **Sekcje (H2 → H3):**
  1. **H2:** Co sprawdzam — lista 5 pkt
  2. **H2:** Co dostajesz — akapity: 1
  3. **H2:** Czego nie zawiera — lista 3 pkt
  4. **H2:** Jak przesłać plan — akapity: 1
  5. **H2:** Przykład poprawki — akapity: 1
  6. **H2:** Najczęstsze pytania — FAQ (2):
     - Czy sprawdzisz plan z biura podróży?
     - Ile trwa sprawdzenie?
  7. **H2:** Zobacz też — Cennik → `/cennik`; Pakiety z pełnym planem → `/pakiety`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/podroz-poslubna`

- **Meta title** (59): Plan podróży poślubnej – gdzie i kiedy | Asystent w Podróży
- **Meta description** (147): Plan podróży poślubnej: kiedy zacząć planować, kierunki według miesiąca, budżety i łączenie dwóch krajów. Organizacja samodzielnie, plan od 449 zł.
- **Fraza główna:** plan podróży poślubnej · **dodatkowe:** podróż poślubna gdzie; organizacja podróży poślubnej samodzielnie; podróż poślubna Malediwy; podróż poślubna Bali
- **H1:** Plan podróży poślubnej
- **Breadcrumbs:** Strona główna / Podróż poślubna
- **Lead:** Plan podróży poślubnej przygotowuję tak, żebyście mogli zarezerwować wszystko sami, bez marży biura. Na tej stronie znajdziecie kierunki według miesiąca, podpowiedzi, kiedy zacząć planować, i to, jak połączyć dwa kraje w jednym wyjeździe.
- **CTA:** Zamów plan podróży poślubnej → `/?pakiet=premium&zakres=full#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/coconut.jpg` – alt: „Palmy kokosowe nad oceanem – inspiracja na podróż poślubną”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy zacząć planować podróż poślubną — akapity: 2
  2. **H2:** Podróż poślubna – gdzie jechać według miesiąca — akapity: 1; tabela: Miesiąc | Kierunki warte rozważenia, wiersze: 5
  3. **H2:** Podróż poślubna – kierunki — linki: Malediwy – plan podróży → `/kierunki/malediwy`; Bali – plan podróży → `/kierunki/bali`; Mauritius – plan podróży → `/kierunki/mauritius`; Włochy – plan podróży → `/kierunki/wlochy`
     - H3: Podróż poślubna na Malediwy
     - H3: Podróż poślubna na Bali
     - H3: Podróż poślubna na Mauritius
     - H3: Podróż poślubna we Włoszech
  4. **H2:** Ile kosztuje podróż poślubna — akapity: 2
  5. **H2:** Łączenie dwóch kierunków — akapity: 1
  6. **H2:** Formalności — akapity: 1; linki: Informacje dla podróżujących – gov.pl → `https://www.gov.pl/web/dyplomacja/informacje-dla-podrozujacych (zewn., nowa karta)`
  7. **H2:** Voucher jako prezent ślubny — akapity: 1; linki: Vouchery na plan podróży → `/vouchery`
  8. **H2:** Najczęstsze pytania — FAQ (4):
     - Kiedy zamówić plan podróży poślubnej?
     - Czy plan może być niespodzianką dla partnera?
     - Jaki budżet podać w formularzu?
     - Czy połączysz dwa kraje w jednym planie?
  9. **H2:** Zobacz też — Cennik → `/cennik`; Vouchery → `/vouchery`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, DataTable, LinkPills, CardGrid, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/vouchery`

- **Meta title** (57): Voucher na podróż – plan w prezencie | Asystent w Podróży
- **Meta description** (149): Voucher na plan podróży: prezent dla podróżnika na pakiet lub kwotę. Obdarowany wybiera kierunek i termin, plan dostaje w 24 h. Zamów voucher online.
- **Fraza główna:** voucher na podróż · **dodatkowe:** prezent dla podróżnika; voucher na plan podróży; prezent ślubny podróż
- **H1:** Voucher na podróż – plan w prezencie
- **Breadcrumbs:** Strona główna / Vouchery
- **Lead:** Voucher na podróż u mnie to prezent w postaci gotowego planu wyjazdu. Kupujesz go na wybrany pakiet albo na kwotę, a obdarowana osoba sama wybiera kierunek i termin.
- **CTA:** Zamów voucher → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/sunset.jpg` – alt: „Zachód słońca nad oceanem – voucher na podróż jako prezent”
- **Sekcje (H2 → H3):**
  1. **H2:** Prezent dla podróżnika, który nie kurzy się na półce — akapity: 1
  2. **H2:** Jak działa voucher na plan podróży
     - H3: 1. Wybierasz pakiet albo kwotę
     - H3: 2. Dostajesz voucher mailem
     - H3: 3. Obdarowany wpisuje kod w formularzu
  3. **H2:** Ważność i zasady — lista 3 pkt
  4. **H2:** Voucher jako prezent ślubny — akapity: 1; linki: Plan podróży poślubnej → `/podroz-poslubna`
  5. **H2:** Najczęstsze pytania — FAQ (3):
     - Jak długo jest ważny voucher?
     - Czy obdarowany może wybrać dowolny kierunek?
     - Czy dostanę fakturę za voucher?
  6. **H2:** Zobacz też — Cennik → `/cennik`; Podróż poślubna → `/podroz-poslubna`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, BulletList, LinkPills, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/wyjazd-firmowy`

- **Meta title** (57): Organizacja wyjazdu firmowego – plan | Asystent w Podróży
- **Meta description** (151): Organizacja wyjazdu firmowego i plan wyjazdu integracyjnego: program, noclegi, transport, kosztorys na osobę. Wycena po formularzu, od 890 zł, faktura.
- **Fraza główna:** organizacja wyjazdu firmowego · **dodatkowe:** plan wyjazdu integracyjnego; wyjazd integracyjny dla firm plan
- **H1:** Organizacja wyjazdu firmowego – plan dla zespołu
- **Breadcrumbs:** Strona główna / Wyjazd firmowy
- **Lead:** Przygotowuję plan wyjazdu firmowego lub integracyjnego, który Ty lub dział HR rezerwujecie samodzielnie. Dostajesz program, noclegi, transport i kosztorys na osobę. Cena od 890 zł, wycena po formularzu, z fakturą.
- **CTA:** Wypełnij formularz i poproś o wycenę → `/?pakiet=biz#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/florence.jpg` – alt: „Panorama Florencji z katedrą – przykład kierunku na wyjazd firmowy”
- **Sekcje (H2 → H3):**
  1. **H2:** Plan wyjazdu integracyjnego – co zawiera — lista 6 pkt
  2. **H2:** Czego nie zawiera — akapity: 1
  3. **H2:** Jak wygląda wycena — akapity: 1
  4. **H2:** Przykład — akapity: 1
  5. **H2:** Najczęstsze pytania — FAQ (3):
     - Dla ilu osób planujesz wyjazdy firmowe?
     - Czy wystawiasz fakturę na firmę?
     - Czy zaplanujesz wyjazd za granicę?
  6. **H2:** Zobacz też — Cennik → `/cennik`; O mnie → `/o-mnie`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage, Service + Offer

### `/przykladowy-plan`

- **Meta title** (58): Przykładowy plan podróży PDF – zobacz | Asystent w Podróży
- **Meta description** (148): Przykładowy plan podróży PDF: Lizbona i Algarve, 7 dni. Zobacz, jak wygląda plan podróży – loty, noclegi, dzień po dniu, kosztorys i linki. Pobierz.
- **Fraza główna:** przykładowy plan podróży PDF · **dodatkowe:** jak wygląda plan podróży; plan podróży wzór
- **H1:** Przykładowy plan podróży PDF
- **Breadcrumbs:** Strona główna / Przykładowy plan
- **Lead:** Tak wygląda plan podróży, który dostajesz mailem. Przykładowy plan dotyczy 7 dni w Portugalii w zakresie Pełny plan dzień po dniu. Druga wersja pokazuje wariant Lot + nocleg.
- **CTA:** Pobierz przykładowy plan (PDF) → `modal „Pełny plan” (PDF)` · **CTA 2:** Zobacz przykład: lot + nocleg → `modal „Lot + nocleg” (PDF)`
- **Obraz hero:** `img/harbor.jpg` – alt: „Port z łodziami na wybrzeżu – ilustracja przykładowego planu podróży”
- **Sekcje (H2 → H3):**
  1. **H2:** Jak wygląda plan podróży – zawartość — tabela: Strona | Co zawiera, wiersze: 8
  2. **H2:** Wersja Lot + nocleg — akapity: 1
  3. **H2:** Plan w telefonie i offline — akapity: 1
  4. **H2:** Zobacz też — Cennik → `/cennik`; Plan wyjazdu na tydzień → `/pakiety/tydzien`; Portugalia – plan podróży → `/kierunki/portugalia`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, DataTable, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList

### `/o-mnie`

- **Meta title** (53): O mnie – asystent podróży online | Asystent w Podróży
- **Meta description** (152): Kim jestem i jak pracuję: każdy plan przygotowuję osobiście, bez prowizji od hoteli. Dlaczego plan od człowieka, a nie z AI, i jak pracuję. Poznaj mnie.
- **Fraza główna:** asystent podróży online · **dodatkowe:** kto planuje podróże; planer podróży
- **H1:** O mnie – asystent podróży online
- **Breadcrumbs:** Strona główna / O mnie
- **Lead:** Jestem [UZUPEŁNIJ: imię] i przygotowuję indywidualne plany podróży online. Pracuję bez zespołu i bez prowizji od hoteli – każdy plan przygotowuję osobiście.
- **CTA:** Wybierz pakiet i zamów plan → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie autora/autorki planów] – portret”
- **Sekcje (H2 → H3):**
  1. **H2:** Kim jestem — akapity: 1
  2. **H2:** Jak pracuję — lista 5 pkt
  3. **H2:** Dlaczego plan od człowieka, a nie z AI — akapity: 1
     - H3: Realna dostępność i sezonowość
     - H3: Czasy przejazdów i godziny otwarcia
     - H3: Dopasowanie do Was
     - H3: Odpowiedzi po wysyłce
  4. **H2:** Dane firmy — akapity: 1
  5. **H2:** Zobacz też — Jak to działa → `/jak-to-dziala`; Przykładowy plan PDF → `/przykladowy-plan`; FAQ → `/faq`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, BulletList, CardGrid, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, AboutPage + Person

### `/faq`

- **Meta title** (56): FAQ – pytania o plan podróży i ceny | Asystent w Podróży
- **Meta description** (152): Odpowiedzi na pytania o plan podróży: cena, czas realizacji 24 h, płatności, odstąpienie od umowy, poprawki, faktura, vouchery. Sprawdź, zanim zamówisz.
- **Fraza główna:** plan podróży pytania · **dodatkowe:** jak działa planer podróży; FAQ plan podróży
- **H1:** Pytania o plan podróży
- **Breadcrumbs:** Strona główna / FAQ
- **Lead:** Tu znajdziesz odpowiedzi na pytania, które dostaję najczęściej. Jeśli Twojego pytania nie ma, napisz na kontakt@asystentwpodrozy.pl.
- **CTA:** Wybierz pakiet i zamów plan → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** brak w projekcie
- **Sekcje (H2 → H3):**
  1. **H2:** Wszystkie pytania i odpowiedzi — FAQ (19):
     - Czym różnisz się od biura podróży?
     - Czy rezerwujesz loty i hotele?
     - Ile kosztuje plan i od czego zależy cena?
     - Co dostanę w każdym zakresie?
     - Jak szybko dostanę plan i co, jeśli zamówię w weekend?
     - Jakie metody płatności przyjmujesz?
     - Czy mogę odstąpić od umowy?
     - Czy mogę poprosić o poprawki?
     - Czy plan zadziała na telefonie i offline?
     - Czy ceny w planie są gwarantowane?
     - Czy planujesz wyjazdy z dziećmi, z psem, dla osób z ograniczoną mobilnością?
     - Jak działa voucher i jak długo jest ważny?
     - Czy sprawdzisz plan, który przygotowałem sam?
     - Czy wystawiasz fakturę?
     - Czy organizujesz wyjazdy firmowe?
     - Kiedy zamówić plan podróży poślubnej?
     - Czy podróż poślubna może być niespodzianką?
     - Jaki budżet podać przy podróży poślubnej?
     - Czy połączysz dwa kierunki w podróży poślubnej?
  2. **H2:** Zobacz też — Cennik → `/cennik`; Jak to działa → `/jak-to-dziala`; Regulamin → `/regulamin`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

## Hub i landingi kierunków

### `/kierunki`

- **Meta title** (53): Kierunki – plan podróży po kraju | Asystent w Podróży
- **Meta description** (147): Kierunki, które planuję: Włochy, Hiszpania, Portugalia, Madera, Grecja, Japonia, Bali, Malediwy i inne. Kiedy jechać, ile dni, gdzie spać. Sprawdź.
- **Fraza główna:** plan podróży kierunki · **dodatkowe:** gdzie pojechać na urlop; plan podróży po kraju
- **H1:** Kierunki – indywidualny plan podróży po kraju
- **Breadcrumbs:** Strona główna / Kierunki
- **Lead:** Planuję wyjazdy w Europie i dalej. Przy każdym kierunku znajdziesz informacje, kiedy jechać, ile dni wystarczy, jak dolecieć z Polski i gdzie spać – oraz przykładowy szkic 3 dni.
- **CTA:** Zamów plan podróży → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/portofino.jpg` – alt: „Kolorowy port w Portofino – kierunki, które planuję”
- **Sekcje (H2 → H3):**
  1. **H2:** Europa — linki: Włochy → `/kierunki/wlochy`; Hiszpania → `/kierunki/hiszpania`; Portugalia → `/kierunki/portugalia`; Madera → `/kierunki/madera`; Grecja → `/kierunki/grecja`; Chorwacja → `/kierunki/chorwacja`; Wyspy Kanaryjskie → `/kierunki/wyspy-kanaryjskie`; Islandia → `/kierunki/islandia`
  2. **H2:** Azja i Ocean Indyjski — linki: Japonia → `/kierunki/japonia`; Tajlandia → `/kierunki/tajlandia`; Bali → `/kierunki/bali`; Malediwy → `/kierunki/malediwy`; Mauritius → `/kierunki/mauritius`
  3. **H2:** Nie ma Twojego kierunku? — akapity: 1
  4. **H2:** Zobacz też — Rodzaje wyjazdów → `/rodzaje`; Cennik → `/cennik`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, LinkPills, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList

### `/kierunki/wlochy`

- **Meta title** (55): Włochy plan podróży – kiedy jechać | Asystent w Podróży
- **Meta description** (140): Włochy – plan podróży na 3, 7 lub 14 dni: kiedy jechać, gdzie spać w Rzymie, Florencji i na Amalfi, szkic 3 dni. Plan PDF w 24 h, od 149 zł.
- **Fraza główna:** Włochy plan podróży · **dodatkowe:** Włochy co zobaczyć; Włochy ile dni; Włochy kiedy jechać
- **H1:** Włochy – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Włochy
- **Lead:** Włochy to kierunek, który da się zaplanować na weekend w Rzymie albo na dwa tygodnie od Wenecji po Sycylię. Plan podróży po Włoszech układam tak, żeby nie stać w kolejkach i nie spędzać połowy dnia w pociągu.
- **CTA:** Zamów plan: Włochy → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/positano.jpg` – alt: „Kolorowe domy Positano na zboczu nad morzem, wybrzeże Amalfi”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać do Włoch — akapity: 2
  2. **H2:** Włochy – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się do Włoch z Polski — akapity: 2
  4. **H2:** Gdzie spać we Włoszech
     - H3: Rzym
     - H3: Florencja
     - H3: Wybrzeże Amalfi
     - H3: Toskania
  5. **H2:** Włochy – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Starożytny Rzym
     - H3: Dzień 2: Watykan i Prati
     - H3: Dzień 3: Barok i widoki
  6. **H2:** Włochy – na co uważać przy planowaniu — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd do Włoch orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (3):
     - Czy Muzea Watykańskie są otwarte w niedzielę?
     - Czy w Toskanii potrzebne jest auto?
     - Jak poruszać się po Cinque Terre?
  9. **H2:** Zobacz też — Plan city breaku → `/pakiety/city-break`; Podróż poślubna → `/podroz-poslubna`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Włochy bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/hiszpania`

- **Meta title** (57): Hiszpania plan podróży – co zobaczyć | Asystent w Podróży
- **Meta description** (142): Hiszpania – plan podróży: Barcelona, Madryt, Andaluzja. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni. Plan PDF z linkami w 24 h, od 149 zł.
- **Fraza główna:** Hiszpania plan podróży · **dodatkowe:** Hiszpania co zobaczyć; Hiszpania ile dni; Hiszpania kiedy jechać
- **H1:** Hiszpania – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Hiszpania
- **Lead:** Hiszpania daje dużo możliwości na jeden urlop: city break w Barcelonie, Andaluzję z Alhambrą albo tydzień na wybrzeżu z wycieczkami. Plan podróży po Hiszpanii zaczynam od tego, ile chcesz zwiedzać, a ile leżeć na plaży.
- **CTA:** Zamów plan: Hiszpania → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – Alhambra w Grenadzie z górami Sierra Nevada w tle”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać do Hiszpanii — akapity: 2
  2. **H2:** Hiszpania – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się do Hiszpanii z Polski — akapity: 2
  4. **H2:** Gdzie spać w Hiszpanii
     - H3: Barcelona
     - H3: Sewilla
     - H3: Granada
  5. **H2:** Hiszpania – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Gaudí
     - H3: Dzień 2: Stare miasto i plaża
     - H3: Dzień 3: Park i wzgórze
  6. **H2:** Hiszpania – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd do Hiszpanii orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Kiedy kupić bilety do Alhambry?
     - O której Hiszpanie jedzą kolację?
     - Czy po Andaluzji jeździć autem?
     - Ile dni na Andaluzję?
     - Barcelona czy Madryt na pierwszy city break?
  9. **H2:** Zobacz też — Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Hiszpania bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/portugalia`

- **Meta title** (54): Portugalia plan podróży – ile dni | Asystent w Podróży
- **Meta description** (147): Portugalia – plan podróży: Lizbona, Porto, Algarve. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF z linkami w 24 h, od 149 zł za wyjazd.
- **Fraza główna:** Portugalia plan podróży · **dodatkowe:** Portugalia co zobaczyć; Portugalia ile dni; Portugalia kiedy jechać
- **H1:** Portugalia – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Portugalia
- **Lead:** Portugalia jest na tyle mała, że w tydzień połączysz Lizbonę z wybrzeżem Algarve, a w dwa tygodnie przejedziesz kraj z północy na południe. Plan podróży po Portugalii zawsze zaczynam od decyzji, gdzie potrzebne jest auto, a gdzie nie.
- **CTA:** Zamów plan: Portugalia → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – żółty tramwaj na stromej uliczce w Lizbonie”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać do Portugalii — akapity: 2
  2. **H2:** Portugalia – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się do Portugalii z Polski — akapity: 1
  4. **H2:** Gdzie spać w Portugalii
     - H3: Lizbona
     - H3: Porto
     - H3: Algarve
  5. **H2:** Portugalia – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Baixa, Chiado, Alfama
     - H3: Dzień 2: Belém
     - H3: Dzień 3: Sintra
  6. **H2:** Portugalia – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd do Portugalii orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Czy w Lizbonie potrzebne jest auto?
     - Czy połączysz Portugalię z Maderą?
     - Ile dni na Algarve?
     - Lizbona czy Porto na pierwszy raz?
     - Kiedy jest najcieplej w Algarve?
  9. **H2:** Zobacz też — Przykładowy plan: Lizbona i Algarve → `/przykladowy-plan`; Madera – plan podróży → `/kierunki/madera`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Portugalia bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/madera`

- **Meta title** (55): Madera plan podróży – kiedy jechać | Asystent w Podróży
- **Meta description** (146): Madera – plan podróży: lewady, Pico Ruivo, Funchal. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni z autem. Plan PDF w 24 h, od 149 zł za wyjazd.
- **Fraza główna:** Madera plan podróży · **dodatkowe:** Madera co zobaczyć; Madera ile dni; Madera kiedy jechać
- **H1:** Madera – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Madera
- **Lead:** Madera to wyspa na szlaki, punkty widokowe i krótkie przejazdy autem przez tunele. Plan podróży na Maderę układam pod pogodę: inaczej jest na słonecznym południu, inaczej na wilgotnej północy i w górach.
- **CTA:** Zamów plan: Madera → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – szlak wzdłuż lewady wśród zielonych zboczy Madery”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać na Maderę — akapity: 2
  2. **H2:** Madera – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się na Maderę z Polski — akapity: 2
  4. **H2:** Gdzie spać na Maderze
     - H3: Funchal
     - H3: Południowy zachód – Calheta, Ponta do Sol
     - H3: Północ – Santana, Porto Moniz
  5. **H2:** Madera – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Najwyższe szczyty
     - H3: Dzień 2: Lewady
     - H3: Dzień 3: Wschód wyspy
  6. **H2:** Madera – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd na Maderę orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Czy na Maderze potrzebne jest auto?
     - Czy za szlaki trzeba płacić?
     - Madera czy Wyspy Kanaryjskie?
     - Czy na Maderze są plaże?
     - Ile kosztuje wynajem auta na Maderze?
  9. **H2:** Zobacz też — Portugalia – plan podróży → `/kierunki/portugalia`; Wyspy Kanaryjskie → `/kierunki/wyspy-kanaryjskie`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Madera bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/grecja`

- **Meta title** (56): Grecja plan podróży – wyspy i Ateny | Asystent w Podróży
- **Meta description** (149): Grecja – plan podróży: Ateny, Cyklady, Kreta. Kiedy jechać, ile dni, które wyspy połączyć promem i szkic 3 dni. Plan PDF w 24 h, od 149 zł za wyjazd.
- **Fraza główna:** Grecja plan podróży · **dodatkowe:** Grecja co zobaczyć; Grecja ile dni; Grecja kiedy jechać
- **H1:** Grecja – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Grecja
- **Lead:** Grecja to setki wysp i najczęstsze pytanie: którą wybrać. Plan podróży po Grecji zaczynam od tego, czy wolisz jedną wyspę z autem, czy kilka połączonych promami.
- **CTA:** Zamów plan: Grecja → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – białe domy i niebieskie kopuły na Cykladach nad morzem”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać do Grecji — akapity: 2
  2. **H2:** Grecja – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się do Grecji z Polski — akapity: 2
  4. **H2:** Gdzie spać w Grecji
     - H3: Ateny
     - H3: Santorini
     - H3: Naxos i Paros
  5. **H2:** Grecja – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Akropol
     - H3: Dzień 2: Agora i targ
     - H3: Dzień 3: Przylądek Sounion lub Egina
  6. **H2:** Grecja – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd do Grecji orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Które wyspy połączyć promem?
     - Czy na Krecie potrzebne jest auto?
     - Co, jeśli prom zostanie odwołany?
     - Santorini czy Naxos?
     - Czy Grecja nadaje się na city break?
  9. **H2:** Zobacz też — Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Grecja bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/chorwacja`

- **Meta title** (60): Chorwacja plan podróży – trasa, ile dni | Asystent w Podróży
- **Meta description** (145): Chorwacja – plan podróży autem lub samolotem: Istria, Split, Dubrownik, wyspy. Kiedy jechać, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 149 zł.
- **Fraza główna:** Chorwacja plan podróży · **dodatkowe:** Chorwacja co zobaczyć; Chorwacja ile dni; Chorwacja kiedy jechać
- **H1:** Chorwacja – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Chorwacja
- **Lead:** Chorwacja to kierunek, do którego wiele osób jedzie autem, ale coraz częściej też leci. Plan podróży po Chorwacji układam wzdłuż wybrzeża, z wyspami dobranymi do rozkładu promów.
- **CTA:** Zamów plan: Chorwacja → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – mury i dachy starego miasta w Dubrowniku nad Adriatykiem”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać do Chorwacji — akapity: 2
  2. **H2:** Chorwacja – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się do Chorwacji z Polski — akapity: 2
  4. **H2:** Gdzie spać w Chorwacji
     - H3: Split
     - H3: Dubrownik
     - H3: Istria
  5. **H2:** Chorwacja – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Split
     - H3: Dzień 2: Wyspa
     - H3: Dzień 3: Krka
  6. **H2:** Chorwacja – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd do Chorwacji orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Czy bilety na Jeziora Plitwickie trzeba kupić wcześniej?
     - Auto czy samolot do Chorwacji?
     - Jak rezerwować promy na wyspy?
     - Ile dni na Chorwację autem?
     - Gdzie w Chorwacji są piaszczyste plaże?
  9. **H2:** Zobacz też — Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Chorwacja bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/wyspy-kanaryjskie`

- **Meta title** (51): Wyspy Kanaryjskie plan podróży | Asystent w Podróży
- **Meta description** (146): Wyspy Kanaryjskie – plan podróży: Teneryfa, Gran Canaria, Lanzarote, Fuerteventura. Kiedy jechać, ile dni, gdzie spać. Plan PDF w 24 h, od 149 zł.
- **Fraza główna:** Wyspy Kanaryjskie plan podróży · **dodatkowe:** Wyspy Kanaryjskie co zobaczyć; Wyspy Kanaryjskie ile dni; Wyspy Kanaryjskie kiedy jechać
- **H1:** Wyspy Kanaryjskie – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Wyspy Kanaryjskie
- **Lead:** Wyspy Kanaryjskie to najczęstszy kierunek na słońce zimą. Każda wyspa jest inna, więc plan podróży na Kanary zaczynam od wyboru wyspy, a dopiero potem od wyboru hotelu.
- **CTA:** Zamów plan: Wyspy Kanaryjskie → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – wulkan Teide nad chmurami na Teneryfie”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać na Wyspy Kanaryjskie — akapity: 2
  2. **H2:** Wyspy Kanaryjskie – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się na Wyspy Kanaryjskie z Polski — akapity: 2
  4. **H2:** Gdzie spać na Wyspach Kanaryjskich
     - H3: Teneryfa
     - H3: Gran Canaria
     - H3: Lanzarote
  5. **H2:** Wyspy Kanaryjskie – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Teide
     - H3: Dzień 2: Masca i Los Gigantes
     - H3: Dzień 3: Północ
  6. **H2:** Wyspy Kanaryjskie – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd na Wyspy Kanaryjskie orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Którą wyspę wybrać?
     - Czy na Kanarach potrzebne jest auto?
     - Czy zimą da się kąpać w oceanie?
     - Czy Wyspy Kanaryjskie nadają się na święta?
     - Czy z dziećmi lepsza jest Teneryfa czy Gran Canaria?
  9. **H2:** Zobacz też — Madera – plan podróży → `/kierunki/madera`; Podróż z dziećmi → `/rodzaje/podroz-z-dziecmi`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Wyspy Kanaryjskie bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/islandia`

- **Meta title** (59): Islandia plan podróży – trasa, ile dni | Asystent w Podróży
- **Meta description** (144): Islandia – plan podróży: Złoty Krąg, południowe wybrzeże, Ring Road. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 149 zł.
- **Fraza główna:** Islandia plan podróży · **dodatkowe:** Islandia co zobaczyć; Islandia ile dni; Islandia kiedy jechać
- **H1:** Islandia – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Islandia
- **Lead:** Islandia to wyjazd, który zależy od pogody i długości dnia bardziej niż jakikolwiek inny. Plan podróży po Islandii układam z zapasem na wiatr i zamknięte drogi oraz z noclegami zarezerwowanymi z wyprzedzeniem.
- **CTA:** Zamów plan: Islandia → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – wodospad Skógafoss na południu Islandii”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać na Islandię — akapity: 2
  2. **H2:** Islandia – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się na Islandię z Polski — akapity: 1
  4. **H2:** Gdzie spać na Islandii
     - H3: Reykjavik
     - H3: Południe
     - H3: Północ
  5. **H2:** Islandia – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Złoty Krąg
     - H3: Dzień 2: Południowe wybrzeże
     - H3: Dzień 3: Powrót i laguna
  6. **H2:** Islandia – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd na Islandię orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (6):
     - Czy na Islandii potrzebne jest auto 4x4?
     - Gdzie sprawdzić warunki na drogach?
     - Kiedy można zobaczyć zorzę?
     - Czy Islandia jest droga?
     - Ile dni na Islandię zimą?
     - Czy na Islandię można polecieć na weekend?
  9. **H2:** Zobacz też — Roadtrip – plan trasy → `/rodzaje/roadtrip`; Plan podróży na 2 tygodnie → `/pakiety/2-tygodnie`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Islandia bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/japonia`

- **Meta title** (58): Japonia plan podróży – trasa, ile dni | Asystent w Podróży
- **Meta description** (142): Japonia – plan podróży: Tokio, Kioto, Osaka, Hiroszima. Kiedy jechać, ile dni, gdzie spać, czy JR Pass się opłaca. Plan PDF w 24 h, od 349 zł.
- **Fraza główna:** Japonia plan podróży · **dodatkowe:** Japonia co zobaczyć; Japonia ile dni; Japonia kiedy jechać
- **H1:** Japonia – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Japonia
- **Lead:** Japonia ma świetną kolej, ale też dużo decyzji do podjęcia: które miasta, w jakiej kolejności i czy bilet kolejowy się opłaca. Plan podróży po Japonii układam tak, żeby zmieniać hotel jak najrzadziej.
- **CTA:** Zamów plan: Japonia → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – czerwone bramy torii w świątyni Fushimi Inari w Kioto”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać do Japonii — akapity: 2
  2. **H2:** Japonia – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się do Japonii z Polski — akapity: 2
  4. **H2:** Gdzie spać w Japonii
     - H3: Tokio
     - H3: Kioto
     - H3: Osaka
  5. **H2:** Japonia – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Tradycyjne Tokio
     - H3: Dzień 2: Nowoczesne Tokio
     - H3: Dzień 3: Ogrody i targ
  6. **H2:** Japonia – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd do Japonii orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Czy JR Pass się opłaca?
     - Czy w Japonii potrzebna jest gotówka?
     - Ile kosztuje nocleg w Tokio?
     - Ile dni na Japonię na pierwszy raz?
     - Czy w Japonii trudno się porozumieć?
  9. **H2:** Zobacz też — Plan podróży na 2 tygodnie → `/pakiety/2-tygodnie`; Podróż poślubna → `/podroz-poslubna`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Japonia bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/tajlandia`

- **Meta title** (58): Tajlandia plan podróży – kiedy jechać | Asystent w Podróży
- **Meta description** (147): Tajlandia – plan podróży: Bangkok, Chiang Mai, wyspy Andamanu i Zatoki. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 349 zł.
- **Fraza główna:** Tajlandia plan podróży · **dodatkowe:** Tajlandia co zobaczyć; Tajlandia ile dni; Tajlandia kiedy jechać
- **H1:** Tajlandia – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Tajlandia
- **Lead:** Tajlandia ma dwa wybrzeża z różnymi porami deszczowymi, więc plan podróży po Tajlandii zaczynam od miesiąca wyjazdu. Od niego zależy, czy jedziesz na Phuket i Krabi, czy na Koh Samui.
- **CTA:** Zamów plan: Tajlandia → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – łodzie long-tail przy wapiennych skałach w prowincji Krabi”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać do Tajlandii — akapity: 2
  2. **H2:** Tajlandia – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się do Tajlandii z Polski — akapity: 2
  4. **H2:** Gdzie spać w Tajlandii
     - H3: Bangkok
     - H3: Chiang Mai
     - H3: Wyspy Andamanu
  5. **H2:** Tajlandia – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Stare miasto
     - H3: Dzień 2: Targi i kanały
     - H3: Dzień 3: Nowoczesny Bangkok
  6. **H2:** Tajlandia – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd do Tajlandii orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Na które wyspy jechać w styczniu?
     - Jak poruszać się między regionami?
     - Czy Tajlandia nadaje się dla dzieci?
     - Czy Tajlandia jest tania?
     - Ile dni na Tajlandię?
  9. **H2:** Zobacz też — Bali – plan podróży → `/kierunki/bali`; Podróż solo → `/rodzaje/podroz-solo`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Tajlandia bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/bali`

- **Meta title** (53): Bali plan podróży – kiedy jechać | Asystent w Podróży
- **Meta description** (141): Bali – plan podróży: Ubud, Uluwatu, Nusa Penida, Gili. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni. Plan PDF z linkami w 24 h, od 349 zł.
- **Fraza główna:** Bali plan podróży · **dodatkowe:** Bali co zobaczyć; Bali ile dni; Bali kiedy jechać
- **H1:** Bali – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Bali
- **Lead:** Bali jest małe na mapie, ale przejazdy przez korki trwają długo. Plan podróży na Bali układam z 2–3 bazami noclegowymi, żeby nie spędzać pół dnia w samochodzie.
- **CTA:** Zamów plan: Bali → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – tarasy ryżowe Tegallalang koło Ubud na Bali”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać na Bali — akapity: 2
  2. **H2:** Bali – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się na Bali z Polski — akapity: 2
  4. **H2:** Gdzie spać na Bali
     - H3: Ubud
     - H3: Uluwatu
     - H3: Sanur
     - H3: Seminyak i Canggu
  5. **H2:** Bali – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Ubud
     - H3: Dzień 2: Wschód wyspy
     - H3: Dzień 3: Wodospady
  6. **H2:** Bali – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd na Bali orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Jak poruszać się po Bali?
     - Czy Nusa Penida da się zobaczyć w jeden dzień?
     - Bali czy Tajlandia?
     - Czy Bali nadaje się dla rodzin z dziećmi?
     - Ile dni na Bali?
  9. **H2:** Zobacz też — Podróż poślubna → `/podroz-poslubna`; Tajlandia – plan podróży → `/kierunki/tajlandia`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Bali bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/malediwy`

- **Meta title** (57): Malediwy plan podróży – kiedy jechać | Asystent w Podróży
- **Meta description** (146): Malediwy – plan podróży: kiedy jechać, resort czy lokalna wyspa, transfer wodnosamolotem, ile dni. Plan PDF z linkami w 24 h, od 349 zł za wyjazd.
- **Fraza główna:** Malediwy plan podróży · **dodatkowe:** Malediwy co zobaczyć; Malediwy ile dni; Malediwy kiedy jechać
- **H1:** Malediwy – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Malediwy
- **Lead:** Na Malediwach najważniejsze decyzje zapadają przed wyjazdem: resort czy lokalna wyspa, który atol i jak dotrzeć z lotniska. Plan podróży na Malediwy pomaga je podjąć, zanim zapłacisz za willę.
- **CTA:** Zamów plan: Malediwy → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/tropical.jpg` – alt: „Tropikalna zatoka z turkusową wodą – inspiracja na wyjazd na Malediwy”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać na Malediwy — akapity: 2
  2. **H2:** Malediwy – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się na Malediwy z Polski — akapity: 2
  4. **H2:** Gdzie spać na Malediwach
     - H3: Resort na prywatnej wyspie
     - H3: Lokalna wyspa z guesthouse
     - H3: Atol
  5. **H2:** Malediwy – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Przylot i transfer
     - H3: Dzień 2: Rafa
     - H3: Dzień 3: Wycieczka
  6. **H2:** Malediwy – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd na Malediwy orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (5):
     - Resort czy lokalna wyspa?
     - Jaki pakiet wyżywienia wybrać?
     - Ile dni na Malediwach?
     - Czy na Malediwach jest co robić poza plażą?
     - Czy Malediwy da się połączyć z innym krajem?
  9. **H2:** Zobacz też — Podróż poślubna → `/podroz-poslubna`; Mauritius – plan podróży → `/kierunki/mauritius`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Malediwy bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/kierunki/mauritius`

- **Meta title** (57): Mauritius plan podróży – co zobaczyć | Asystent w Podróży
- **Meta description** (148): Mauritius – plan podróży: plaże, Chamarel, Le Morne, Black River Gorges. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 349 zł.
- **Fraza główna:** Mauritius plan podróży · **dodatkowe:** Mauritius co zobaczyć; Mauritius ile dni; Mauritius kiedy jechać
- **H1:** Mauritius – indywidualny plan podróży
- **Breadcrumbs:** Strona główna / Kierunki (`/kierunki`) / Mauritius
- **Lead:** Mauritius łączy plaże z wnętrzem wyspy, w którym są wodospady i park narodowy. Plan podróży na Mauritius układam z autem na kilka dni i bazą dobraną do pory roku i wiatru.
- **CTA:** Zamów plan: Mauritius → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** **brak (placeholder)** – alt: „[UZUPEŁNIJ: zdjęcie] – góra Le Morne Brabant nad laguną na Mauritiusie”
- **Sekcje (H2 → H3):**
  1. **H2:** Kiedy jechać na Mauritius — akapity: 2
  2. **H2:** Mauritius – ile dni wystarczy
     - H3: 3 dni
     - H3: 7 dni
     - H3: 14 dni
  3. **H2:** Jak dostać się na Mauritius z Polski — akapity: 1
  4. **H2:** Gdzie spać na Mauritiusie
     - H3: Zachód – Flic en Flac, Le Morne
     - H3: Północ – Grand Baie
     - H3: Wschód – Belle Mare
  5. **H2:** Mauritius – co zobaczyć: przykładowy szkic 3 dni — akapity: 1; linki: Zobacz, jak wygląda pełny plan PDF → `/przykladowy-plan`
     - H3: Dzień 1: Południowy zachód
     - H3: Dzień 2: Laguna
     - H3: Dzień 3: Północ i stolica
  6. **H2:** Mauritius – praktyczne wskazówki — akapity: 2; lista 4 pkt
  7. **H2:** Ile kosztuje wyjazd na Mauritius orientacyjnie — akapity: 2
  8. **H2:** Najczęstsze pytania — FAQ (6):
     - Czy na Mauritiusie potrzebne jest auto?
     - Mauritius czy Malediwy?
     - Którą stronę wyspy wybrać zimą?
     - Ile dni na Mauritius?
     - Czy Mauritius nadaje się na podróż poślubną?
     - Czy na Mauritiusie można nurkować?
  9. **H2:** Zobacz też — Podróż poślubna → `/podroz-poslubna`; Malediwy – plan podróży → `/kierunki/malediwy`; Cennik planu podróży → `/cennik`; Wszystkie kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Mauritius bez godzin researchu — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, LinkPills, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

## Hub i landingi rodzajów wyjazdów

### `/rodzaje`

- **Meta title** (58): Rodzaje wyjazdów – plan na każdy styl | Asystent w Podróży
- **Meta description** (140): Plan podróży z dziećmi, roadtrip, podróż solo, długi weekend i tani wyjazd. Zobacz, jak planuję każdy rodzaj wyjazdu. PDF w 24 h, od 149 zł.
- **Fraza główna:** rodzaje wyjazdów plan · **dodatkowe:** plan wyjazdu na zamówienie
- **H1:** Rodzaje wyjazdów, które planuję
- **Breadcrumbs:** Strona główna / Rodzaje wyjazdów
- **Lead:** Inaczej planuję tydzień z dwójką małych dzieci, a inaczej samotny objazd autem. Wybierz rodzaj wyjazdu, żeby zobaczyć, na co zwracam uwagę.
- **CTA:** Zamów plan podróży → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/cliffbay.jpg` – alt: „Zatoka wśród klifów – różne rodzaje wyjazdów”
- **Sekcje (H2 → H3):**
  1. **H2:** Wybierz rodzaj wyjazdu — linki: Podróż z dziećmi → `/rodzaje/podroz-z-dziecmi`; Roadtrip → `/rodzaje/roadtrip`; Podróż solo → `/rodzaje/podroz-solo`; Długi weekend → `/rodzaje/dlugi-weekend`; Tani wyjazd → `/rodzaje/tani-wyjazd`; Podróż poślubna → `/podroz-poslubna`; Wyjazd firmowy → `/wyjazd-firmowy`
  2. **H2:** Zobacz też — Kierunki → `/kierunki`; Cennik → `/cennik`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, LinkPills, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList

### `/rodzaje/podroz-z-dziecmi`

- **Meta title** (52): Podróż z dziećmi – plan wyjazdu | Asystent w Podróży
- **Meta description** (144): Podróż z dziećmi – plan wyjazdu dopasowany do wieku dzieci: loty w dobrych godzinach, pokoje rodzinne, krótkie przejazdy. PDF w 24 h, od 149 zł.
- **Fraza główna:** podróż z dziećmi plan · **dodatkowe:** wakacje z dziećmi plan; gdzie z dziećmi za granicę
- **H1:** Podróż z dziećmi – plan wyjazdu dla rodziny
- **Breadcrumbs:** Strona główna / Rodzaje wyjazdów (`/rodzaje`) / Podróż z dziećmi
- **Lead:** Plan podróży z dziećmi układam pod rytm dnia rodziny: drzemki, posiłki i krótsze przejazdy. Dostajesz loty w rozsądnych godzinach, noclegi z pokojem rodzinnym i atrakcje, które dzieci naprawdę zainteresują.
- **CTA:** Zamów plan wyjazdu z dziećmi → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/manarola.jpg` – alt: „Nadmorskie miasteczko Manarola – przykład kierunku na wyjazd z dziećmi”
- **Sekcje (H2 → H3):**
  1. **H2:** Na co zwracam uwagę przy planie z dziećmi — lista 5 pkt
  2. **H2:** Wakacje z dziećmi – kierunki — linki: Wyspy Kanaryjskie → `/kierunki/wyspy-kanaryjskie`; Grecja → `/kierunki/grecja`; Portugalia → `/kierunki/portugalia`
     - H3: Dla małych dzieci (0–5 lat)
     - H3: Dla dzieci w wieku szkolnym
  3. **H2:** Jaki zakres wybrać — akapity: 1
  4. **H2:** Przykład: Kreta z dwójką dzieci, 7 dni — akapity: 1
  5. **H2:** Najczęstsze pytania — FAQ (3):
     - Czy uwzględniasz wózek?
     - Czy cena zależy od liczby dzieci?
     - Czy planujesz wyjazdy z psem?
  6. **H2:** Zobacz też — Cennik → `/cennik`; Kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, BulletList, LinkPills, CardGrid, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/rodzaje/roadtrip`

- **Meta title** (53): Roadtrip – plan trasy samochodem | Asystent w Podróży
- **Meta description** (150): Roadtrip – plan trasy samochodem: odcinki dzienne, noclegi po drodze, wynajem auta, parkingi i opłaty. Plan PDF z linkami w 24 h, od 249 zł za wyjazd.
- **Fraza główna:** roadtrip plan trasy · **dodatkowe:** podróż samochodem plan trasy; objazdówka autem plan
- **H1:** Roadtrip – plan trasy samochodem
- **Breadcrumbs:** Strona główna / Rodzaje wyjazdów (`/rodzaje`) / Roadtrip
- **Lead:** Plan trasy na roadtrip przygotowuję tak, żeby dzienny odcinek dało się przejechać bez pośpiechu i z przerwami na to, po co jedziesz. Dostajesz trasę dzień po dniu, noclegi po drodze i informacje o opłatach drogowych.
- **CTA:** Zamów plan trasy → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/tuscany.jpg` – alt: „Kręta droga wśród wzgórz Toskanii – przykład trasy na roadtrip”
- **Sekcje (H2 → H3):**
  1. **H2:** Co zawiera plan roadtripu — lista 5 pkt
  2. **H2:** Ile kilometrów dziennie — akapity: 1
  3. **H2:** Popularne trasy — linki: Islandia – plan podróży → `/kierunki/islandia`; Hiszpania → `/kierunki/hiszpania`; Włochy → `/kierunki/wlochy`
     - H3: Islandia – Ring Road
     - H3: Andaluzja
     - H3: Toskania i Umbria
  4. **H2:** Najczęstsze pytania — FAQ (2):
     - Czy zaplanujesz roadtrip własnym autem z Polski?
     - Który pakiet wybrać?
  5. **H2:** Zobacz też — Plan podróży na 2 tygodnie → `/pakiety/2-tygodnie`; Cennik → `/cennik`; Kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, BulletList, LinkPills, CardGrid, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/rodzaje/podroz-solo`

- **Meta title** (59): Podróż solo – plan wyjazdu w pojedynkę | Asystent w Podróży
- **Meta description** (144): Podróż solo – plan wyjazdu dla jednej osoby: bezpieczne dzielnice, noclegi z dobrą komunikacją, transport po zmroku. Plan PDF w 24 h, od 149 zł.
- **Fraza główna:** podróż solo plan · **dodatkowe:** wyjazd samemu plan; podróż w pojedynkę
- **H1:** Podróż solo – plan wyjazdu w pojedynkę
- **Breadcrumbs:** Strona główna / Rodzaje wyjazdów (`/rodzaje`) / Podróż solo
- **Lead:** Plan podróży solo układam z myślą o jednej osobie: noclegi w dobrze skomunikowanych dzielnicach, powrót do hotelu bez długich spacerów po zmroku i miejsca, w których łatwo zjeść samemu.
- **CTA:** Zamów plan podróży solo → `/#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/cliffbay.jpg` – alt: „Zatoka wśród klifów – inspiracja na podróż solo”
- **Sekcje (H2 → H3):**
  1. **H2:** Na co zwracam uwagę przy podróży solo — lista 5 pkt
  2. **H2:** Kierunki na pierwszą podróż solo — akapity: 1; linki: Japonia → `/kierunki/japonia`; Madera → `/kierunki/madera`; Tajlandia → `/kierunki/tajlandia`
  3. **H2:** Ile to kosztuje — akapity: 1
  4. **H2:** Najczęstsze pytania — FAQ (2):
     - Czy cena planu jest niższa dla jednej osoby?
     - Czy pomożesz z noclegiem w hostelu?
  5. **H2:** Zobacz też — Cennik → `/cennik`; Kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, BulletList, LinkPills, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/rodzaje/dlugi-weekend`

- **Meta title** (56): Długi weekend – gdzie jechać i plan | Asystent w Podróży
- **Meta description** (146): Długi weekend – gdzie jechać na 3–4 dni z Polski i jak go zaplanować: loty, nocleg, plan zwiedzania. Plan city breaku w 24 h, od 149 zł za wyjazd.
- **Fraza główna:** długi weekend gdzie · **dodatkowe:** gdzie na długi weekend; plan na długi weekend
- **H1:** Długi weekend – gdzie jechać i jak go zaplanować
- **Breadcrumbs:** Strona główna / Rodzaje wyjazdów (`/rodzaje`) / Długi weekend
- **Lead:** Na długi weekend najlepiej wybrać kierunek z bezpośrednim lotem do 3 godzin i nocleg blisko centrum. Plan długiego weekendu przygotowuję w pakiecie City break, od 149 zł za cały wyjazd.
- **CTA:** Zamów plan na długi weekend → `/?pakiet=city&zakres=full#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/venice.jpg` – alt: „Canal Grande w Wenecji – kierunek na długi weekend”
- **Sekcje (H2 → H3):**
  1. **H2:** Gdzie na długi weekend
     - H3: Wiosną
     - H3: Latem
     - H3: Jesienią
     - H3: Zimą
  2. **H2:** Jak zaplanować długi weekend — lista 4 pkt
  3. **H2:** Terminy długich weekendów — akapity: 1
  4. **H2:** Najczęstsze pytania — FAQ (2):
     - Kiedy zamówić plan na długi weekend?
     - Czy 3 dni to dużo czasu?
  5. **H2:** Zobacz też — Plan city breaku → `/pakiety/city-break`; Cennik → `/cennik`; Kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, CardGrid, BulletList, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

### `/rodzaje/tani-wyjazd`

- **Meta title** (57): Tani wyjazd – plan w niskim budżecie | Asystent w Podróży
- **Meta description** (142): Tani wyjazd – plan podróży w niskim budżecie: tanie loty, noclegi z kuchnią, darmowe atrakcje i transport lokalny. Plan PDF w 24 h, od 149 zł.
- **Fraza główna:** tani wyjazd plan · **dodatkowe:** tanie wakacje plan; wyjazd za granicę w niskim budżecie
- **H1:** Tani wyjazd – plan podróży w niskim budżecie
- **Breadcrumbs:** Strona główna / Rodzaje wyjazdów (`/rodzaje`) / Tani wyjazd
- **Lead:** Plan taniego wyjazdu zaczynam od budżetu, który podajesz w formularzu, a nie od kierunku. Szukam tanich lotów w elastycznych datach, noclegów z kuchnią i atrakcji, za które nie trzeba płacić.
- **CTA:** Zamów plan taniego wyjazdu → `/?pakiet=week&zakres=flight#zamow` · **CTA 2:** Zobacz cennik → `/cennik` (domyślne)
- **Obraz hero:** `img/seashore.jpg` – alt: „Wybrzeże morskie – inspiracja na tani wyjazd”
- **Sekcje (H2 → H3):**
  1. **H2:** Jak obniżam koszt wyjazdu — lista 5 pkt
  2. **H2:** Który zakres wybrać — akapity: 1
  3. **H2:** Kierunki na tani wyjazd — akapity: 1; linki: Portugalia → `/kierunki/portugalia`; Grecja → `/kierunki/grecja`; Tajlandia → `/kierunki/tajlandia`
  4. **H2:** Najczęstsze pytania — FAQ (2):
     - Czy plan za 149 zł się opłaca przy tanim wyjeździe?
     - Jak podać budżet?
  5. **H2:** Zobacz też — Sprawdzenie planu → `/pakiety/sprawdzenie-planu`; Cennik → `/cennik`; Kierunki → `/kierunki`
  - **Końcowe CTA (H2):** Gotowy plan w 24 godziny — „Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami wysyłam w ciągu 24 godzin od płatności.”
- **Komponenty:** Breadcrumbs, PageHero, EndCta, HeroFigure, ContentSection, BulletList, LinkPills, FaqAccordion, RelatedLinks
- **JSON-LD (propozycja):** BreadcrumbList, FAQPage

---

## sitemap.xml i robots.txt

- `src/app/sitemap.ts` generuje 37 adresów: `/`, 33 podstrony treściowe (z danych w `src/content/`), 3 strony prawne. Bez `/zamowienie/*`.
- `src/app/robots.ts`: `Allow: /`, `Disallow: /zamowienie/`, `Disallow: /api/`, link do sitemap.
- `noindex, nofollow` w `metadata.robots` na `/zamowienie/potwierdzenie` i 404.

## Linkowanie wewnętrzne (z projektu)

- Strona główna → `/jak-to-dziala`, `/rodzaje`, `/cennik`, `/vouchery`, `/faq`, `/przykladowy-plan` (przez nawigację).
- Stopka linkuje do wszystkich usług, 13 kierunków, 5 rodzajów i 3 stron prawnych.
- Huby `/kierunki`, `/rodzaje`, `/pakiety` linkują do wszystkich swoich podstron; podstrony wracają do hubu przez breadcrumbs i „Zobacz też”.
- Sprawdzone skryptem: każda z 33 podstron treściowych ma co najmniej 2 linki przychodzące (strona główna, stopka lub inne podstrony).
