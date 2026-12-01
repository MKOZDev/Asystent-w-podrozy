import type { ContentPage } from "@/content/pages/types";

export const servicePages: readonly ContentPage[] = [
  {
    slug: "cennik",
    path: "/cennik",
    title: "Ile kosztuje zaplanowanie podróży? | Asystent w Podróży",
    description:
      "Cennik planu podróży: od 149 zł za cały wyjazd do 4 osób. Tabela długość × zakres, cena za dzień planowania, plan w 24 h. Sprawdź i wybierz pakiet.",
    keyphrase: "ile kosztuje zaplanowanie podróży",
    keyphrases: ["cennik planu podróży", "cena planu podróży za dzień"],
    h1: "Ile kosztuje zaplanowanie podróży?",
    lead: "Zaplanowanie podróży u mnie kosztuje od 149 do 1290 zł za cały wyjazd do 4 osób. Cena zależy od dwóch rzeczy: długości wyjazdu i zakresu planu. Płacisz raz, przy zamówieniu, a plan dostajesz w ciągu 24 godzin.",
    breadcrumbLabel: "Cennik",
    breadcrumbs: [],
    cta: {
      label: "Wybierz pakiet i wypełnij formularz",
      href: "/#zamow",
    },
    image: {
      src: "/img/page-rocky-coastline-aerial.jpg",
      alt: "Skaliste wybrzeże z turkusową wodą z lotu ptaka – ilustracja cennika planów podróży",
    },
    blocks: [
      {
        heading: "Cennik planu podróży – tabela",
        paragraphs: [
          "Wiersze to długość wyjazdu, kolumny to zakres. Pod każdą ceną podaję przelicznik za dzień planowania, liczony dla najdłuższego wyjazdu w danym przedziale – łatwiej porównać ofertę z usługami rozliczanymi za dzień.",
        ],
        table: {
          head: [
            "Długość wyjazdu",
            "Lot + nocleg",
            "Lot + nocleg + propozycje",
            "Pełny plan dzień po dniu",
          ],
          rows: [
            [
              "City break (do 4 dni)",
              "149 zł · ok. 37 zł/dzień",
              "249 zł · ok. 62 zł/dzień",
              "349 zł · ok. 87 zł/dzień",
            ],
            [
              "Tydzień (5–8 dni)",
              "249 zł · ok. 31 zł/dzień",
              "449 zł · ok. 56 zł/dzień",
              "649 zł · ok. 81 zł/dzień",
            ],
            [
              "Dłuższa podróż (9–14 dni)",
              "349 zł · ok. 25 zł/dzień",
              "690 zł · ok. 49 zł/dzień",
              "990 zł · ok. 71 zł/dzień",
            ],
            [
              "Podróż poślubna (do 14 dni)",
              "od 449 zł · od ok. 32 zł/dzień",
              "od 890 zł · od ok. 64 zł/dzień",
              "od 1290 zł · od ok. 92 zł/dzień",
            ],
          ],
        },
        bullets: [
          "Cena dotyczy całego wyjazdu do 4 osób, nie każdej osoby osobno.",
          "Sprzedawca zwolniony z VAT – na życzenie wystawiam fakturę bez VAT.",
          "Kwoty w tabeli to koszt planu. Bilety lotnicze i noclegi rezerwujesz i opłacasz sam, bez mojej marży.",
        ],
      },
      {
        heading: "Co zawiera każdy zakres",
        cards: [
          {
            heading: "Lot + nocleg",
            paragraphs: [
              "Lot: 2–3 połączenia z Twojego lotniska z cenami orientacyjnymi na dzień przygotowania planu, informacją o bagażu i linkami do rezerwacji.",
              "Nocleg: 2–3 opcje w wybranym standardzie, z wyżywieniem lub bez (śniadania, HB, all inclusive). Przy każdej piszę, dlaczego ta lokalizacja ma sens dla Twojego planu dnia.",
            ],
          },
          {
            heading: "Lot + nocleg + propozycje",
            paragraphs: [
              "Wszystko z wariantu Lot + nocleg oraz lista miejsc na miejscu: atrakcje z godzinami otwarcia, restauracje, plaże, transfer z lotniska, transport lokalny i ewentualny wynajem auta. Bez sztywnego harmonogramu – układasz dni sam.",
            ],
          },
          {
            heading: "Pełny plan dzień po dniu",
            paragraphs: [
              "Harmonogram każdego dnia: rano, popołudnie, wieczór, z czasami przejazdów, linkami do Google Maps i biletów. Do tego budżet dzienny i kosztorys całego wyjazdu oraz wsparcie mailowe w trakcie podróży.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz przykładowy plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Pakiety z osobną ceną",
        cards: [
          {
            heading: "Sprawdzenie Twojego planu – 79 zł",
            paragraphs: [
              "Masz już plan, ale chcesz drugiej pary oczu? Sprawdzam trasę, czasy przejazdów, godziny otwarcia i lokalizację noclegów. Dostajesz listę konkretnych poprawek.",
            ],
          },
          {
            heading: "Wyjazd firmowy – od 890 zł",
            paragraphs: [
              "Wyjazd integracyjny lub firmowy dla zespołu. Cenę podaję po formularzu, bo zależy od liczby osób i programu. Wystawiam fakturę.",
            ],
          },
          {
            heading: "Voucher prezentowy",
            paragraphs: [
              "Na wybrany pakiet albo na kwotę. Obdarowani sami wybiorą kierunek i termin.",
            ],
          },
        ],
        links: [
          {
            label: "Sprawdzenie planu podróży",
            href: "/pakiety/sprawdzenie-planu",
          },
          {
            label: "Wyjazd firmowy",
            href: "/wyjazd-firmowy",
          },
          {
            label: "Vouchery",
            href: "/vouchery",
          },
        ],
      },
      {
        heading: "Od czego zależy cena",
        paragraphs: [
          "Dłuższy wyjazd to więcej dni do rozpisania, więcej przejazdów do sprawdzenia i zwykle więcej niż jeden nocleg. Szerszy zakres to więcej pracy na każdy dzień: w pełnym planie sprawdzam godziny otwarcia, czasy dojazdu i kolejność zwiedzania.",
          "Podróż poślubna i dalekie kierunki mają cenę „od”, bo często łączą dwa kraje, przesiadki i formalności wjazdowe. Jeśli trasa wymaga więcej pracy niż standardowo, piszę o tym przed startem – nie dopłacasz nic bez Twojej zgody.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy cena zależy od liczby osób?",
        answer:
          "Nie. Cena dotyczy całego wyjazdu do 4 osób. Przy większej grupie przygotowuję indywidualną wycenę i podaję ją, zanim zapłacisz.",
      },
      {
        question: "Czy w cenie są bilety i hotele?",
        answer:
          "Nie. Płacisz tylko za przygotowanie planu. Loty, noclegi i bilety rezerwujesz sam przez linki z planu, bezpośrednio u przewoźników i obiektów.",
      },
      {
        question: "Czy wystawiasz fakturę?",
        answer:
          "Tak, wystawiam fakturę bez VAT, bo korzystam ze zwolnienia z VAT. Dane do faktury podajesz w ostatnim kroku formularza.",
      },
    ],
    related: [
      {
        label: "Jak zamówić plan podróży",
        href: "/jak-to-dziala",
      },
      {
        label: "Plan city breaku",
        href: "/pakiety/city-break",
      },
      {
        label: "Plan wyjazdu na tydzień",
        href: "/pakiety/tydzien",
      },
      {
        label: "Plan podróży na 2 tygodnie",
        href: "/pakiety/2-tygodnie",
      },
    ],
  },
  {
    slug: "jak-to-dziala",
    path: "/jak-to-dziala",
    title: "Jak zamówić plan podróży w 24 godziny | Asystent w Podróży",
    description:
      "Jak zamówić plan podróży: wybierasz pakiet, wypełniasz formularz w 5 minut, płacisz online. Plan PDF z linkami dostajesz w 24 h. Zobacz cały proces.",
    keyphrase: "jak zamówić plan podróży",
    keyphrases: ["plan podróży w 24 godziny", "zamówienie planu podróży online"],
    h1: "Jak zamówić plan podróży",
    lead: "Plan podróży zamawiasz w trzech krokach: wybierasz pakiet, wypełniasz formularz i płacisz online. Gotowy plan wysyłam mailem jako PDF w ciągu 24 godzin od płatności i kompletnego formularza.",
    breadcrumbLabel: "Jak to działa",
    breadcrumbs: [],
    cta: {
      label: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut",
      href: "/#zamow",
    },
    image: {
      src: "/img/page-golden-sunset.jpg",
      alt: "Złoty zachód słońca odbity w wodzie przy brzegu morza – ilustracja procesu zamawiania planu podróży",
    },
    blocks: [
      {
        heading: "Trzy kroki po Twojej stronie",
        cards: [
          {
            heading: "1. Wybierasz pakiet",
            paragraphs: [
              "Wybierasz długość wyjazdu i zakres: Lot + nocleg, Lot + nocleg + propozycje albo Pełny plan dzień po dniu. Ceny są jawne, od 149 zł za cały wyjazd.",
            ],
          },
          {
            heading: "2. Wypełniasz formularz",
            paragraphs: [
              "Formularz ma 3 kroki: kierunek i termin, Wy i Wasz styl, pakiet z podsumowaniem i zgodami. Jeśli nie wiesz, dokąd jechać, zaznacz „Nie wiem – zaproponuj mi” i opisz, czego szukasz.",
            ],
          },
          {
            heading: "3. Płacisz online",
            paragraphs: [
              "BLIK, karta (Visa, Mastercard), Przelewy24, Apple Pay lub Google Pay. Jedna płatność na starcie, bez drugiej raty.",
            ],
          },
        ],
      },
      {
        heading: "Plan podróży w 24 godziny – co robię ja",
        paragraphs: [
          "Po płatności sprawdzam formularz. Jeśli wszystko jest jasne, przygotowuję plan i wysyłam go mailem w ciągu 24 godzin. Dostajesz PDF z klikalnymi linkami do rezerwacji, Google Maps i biletów.",
          "Jeśli czegoś brakuje – na przykład nie wiem, czy dzieci śpią w osobnym łóżku – piszę jedno konkretne pytanie. Wtedy 24 godziny liczę od Twojej odpowiedzi.",
        ],
        bullets: [
          "Zamówienia w weekendy i święta: 24 godziny liczę w dni robocze, więc plan z zamówienia sobotniego lub niedzielnego dostajesz do końca poniedziałku.",
          "Poprawki w cenie: 2 rundy w każdym zakresie. Plan to propozycja aktualna na dzień przygotowania.",
          "Pytania po wysyłce planu: odpowiadam mailowo pon.–pt. w godz. 9:00–18:00.",
        ],
      },
      {
        heading: "Co dzieje się po wysyłce planu",
        paragraphs: [
          "Rezerwujesz sam, w swoim tempie, na swoje dane. Nie pobieram prowizji od hoteli ani przewoźników, więc w planie nie ma „sponsorowanych” propozycji.",
          "Ceny w planie są orientacyjne na dzień przygotowania. Jeśli przed rezerwacją coś wyraźnie podrożeje, napisz – zaproponuję alternatywę w ramach poprawek.",
        ],
      },
      {
        heading: "Dlaczego plan od człowieka, a nie z AI",
        paragraphs: [
          "Narzędzia AI dobrze sprawdzają się do burzy mózgów. Plan, za który płacisz, musi jednak działać w konkretnym terminie.",
        ],
        bullets: [
          "Sprawdzam realną dostępność noclegów i lotów w Twoich datach, a nie typowe ceny.",
          "Biorę pod uwagę sezonowość: zamknięte atrakcje poza sezonem, święta lokalne, pogodę.",
          "Liczę czasy przejazdów i godziny otwarcia, żeby dzień dało się przejść bez biegania.",
          "Dopasowuję tempo do Was – inaczej planuję dla pary, inaczej dla rodziny z 3-latkiem.",
          "Odpowiadam na pytania po wysyłce i poprawiam plan, gdy coś się zmieni.",
        ],
      },
    ],
    faq: [
      {
        question: "Jak szybko dostanę plan?",
        answer:
          "W ciągu 24 godzin od płatności i kompletnego formularza. Jeśli muszę o coś dopytać, czas liczę od Twojej odpowiedzi.",
      },
      {
        question: "Co, jeśli zamówię w weekend?",
        answer:
          "24 godziny liczę w dni robocze (pon.–pt.). Zamówienie z piątku po południu, z soboty lub z niedzieli realizuję do końca poniedziałku, a gdy poniedziałek jest świętem – do końca kolejnego dnia roboczego.",
      },
      {
        question: "Czy rezerwujesz loty i hotele?",
        answer:
          "Nie. Nie jestem biurem podróży ani pośrednikiem. Dostajesz linki i rezerwujesz sam – masz pełną kontrolę nad warunkami i płatnościami.",
      },
    ],
    related: [
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Przykładowy plan PDF",
        href: "/przykladowy-plan",
      },
      {
        label: "Wszystkie pytania",
        href: "/faq",
      },
    ],
  },
  {
    slug: "pakiety",
    path: "/pakiety",
    title: "Pakiety planów podróży – od 149 zł | Asystent w Podróży",
    description:
      "Pakiety planów podróży: city break, tydzień, 2 tygodnie, podróż poślubna, sprawdzenie planu i wyjazd firmowy. Jawne ceny, plan w 24 h. Wybierz swój.",
    keyphrase: "pakiety planów podróży",
    keyphrases: ["plan podróży na zamówienie cena"],
    h1: "Pakiety planów podróży",
    lead: "Każdy pakiet to indywidualny plan podróży z jawną ceną za cały wyjazd do 4 osób. Wybierz długość wyjazdu, a w formularzu zdecydujesz, jak szczegółowy ma być plan.",
    breadcrumbLabel: "Pakiety",
    breadcrumbs: [],
    cta: {
      label: "Wybierz pakiet i wypełnij formularz",
      href: "/#zamow",
    },
    image: {
      src: "/img/page-tropical-beach-aerial.jpg",
      alt: "Biała plaża z palmami nad turkusowym morzem z lotu ptaka – ilustracja pakietów planów podróży",
    },
    blocks: [
      {
        heading: "Pakiety według długości wyjazdu",
        cards: [
          {
            heading: "City break – do 4 dni",
            paragraphs: ["Od 149 zł. Krótki wyjazd do miasta, najczęściej na przedłużony weekend."],
          },
          {
            heading: "Tydzień – 5 do 8 dni",
            paragraphs: ["Od 249 zł. Klasyczny urlop w jednym lub dwóch miejscach."],
          },
          {
            heading: "Dłuższa podróż – 9 do 14 dni",
            paragraphs: ["Od 349 zł. Objazd regionu, kilka baz noclegowych, przejazdy."],
          },
          {
            heading: "Podróż poślubna – do 14 dni",
            paragraphs: ["Od 449 zł. Dalekie kierunki, łączenie dwóch krajów, przesiadki."],
          },
        ],
        links: [
          {
            label: "Plan city breaku",
            href: "/pakiety/city-break",
          },
          {
            label: "Plan wyjazdu na tydzień",
            href: "/pakiety/tydzien",
          },
          {
            label: "Plan podróży na 2 tygodnie",
            href: "/pakiety/2-tygodnie",
          },
          {
            label: "Plan podróży poślubnej",
            href: "/podroz-poslubna",
          },
        ],
      },
      {
        heading: "Pakiety specjalne",
        cards: [
          {
            heading: "Sprawdzenie Twojego planu – 79 zł",
            paragraphs: ["Sprawdzam plan, który już masz, i odsyłam listę poprawek."],
          },
          {
            heading: "Wyjazd firmowy – od 890 zł",
            paragraphs: ["Program wyjazdu integracyjnego z wyceną po formularzu i fakturą."],
          },
        ],
        links: [
          {
            label: "Sprawdzenie planu podróży",
            href: "/pakiety/sprawdzenie-planu",
          },
          {
            label: "Organizacja wyjazdu firmowego",
            href: "/wyjazd-firmowy",
          },
        ],
      },
    ],
    faq: [],
    related: [
      {
        label: "Pełny cennik w tabeli",
        href: "/cennik",
      },
      {
        label: "Vouchery prezentowe",
        href: "/vouchery",
      },
    ],
  },
  {
    slug: "podroz-poslubna",
    path: "/podroz-poslubna",
    title: "Plan podróży poślubnej – gdzie i kiedy | Asystent w Podróży",
    description:
      "Plan podróży poślubnej: kiedy zacząć planować, kierunki według miesiąca, budżety i łączenie dwóch krajów. Organizacja samodzielnie, plan od 449 zł.",
    keyphrase: "plan podróży poślubnej",
    keyphrases: [
      "podróż poślubna gdzie",
      "organizacja podróży poślubnej samodzielnie",
      "podróż poślubna Malediwy",
      "podróż poślubna Bali",
    ],
    h1: "Plan podróży poślubnej",
    lead: "Plan podróży poślubnej przygotowuję tak, żebyście mogli zarezerwować wszystko sami, bez marży biura. Na tej stronie znajdziecie kierunki według miesiąca, podpowiedzi, kiedy zacząć planować, i to, jak połączyć dwa kraje w jednym wyjeździe.",
    breadcrumbLabel: "Podróż poślubna",
    breadcrumbs: [],
    cta: {
      label: "Zamów plan podróży poślubnej",
      href: "/?pakiet=premium&zakres=full#zamow",
    },
    image: {
      src: "/img/page-honeymoon-couple-beach.jpg",
      alt: "Para trzymająca się za ręce na plaży na Bali, widziana od tyłu – inspiracja na podróż poślubną",
    },
    blocks: [
      {
        heading: "Kiedy zacząć planować podróż poślubną",
        paragraphs: [
          "Najlepiej 4–8 miesięcy przed wyjazdem. Przy dalekich kierunkach to czas na wybór lotów z wygodnymi przesiadkami, ewentualną wizę i szczepienia. Jeśli ślub jest wcześniej, a wyjazd później, możecie zamówić plan po ślubie – mam wtedy aktualne ceny.",
          "Przy kierunkach z porą deszczową, takich jak Bali czy Zanzibar, termin ślubu często decyduje o kierunku, a nie odwrotnie.",
        ],
      },
      {
        heading: "Podróż poślubna – gdzie jechać według miesiąca",
        paragraphs: [
          "Tabela to punkt wyjścia. Pogoda bywa różna w różnych częściach kraju, dlatego przy każdym planie sprawdzam konkretny region i termin.",
        ],
        table: {
          head: ["Miesiąc", "Kierunki warte rozważenia"],
          rows: [
            [
              "Styczeń – marzec",
              "Malediwy, Mauritius, Tajlandia (wybrzeże Andamanu), Wyspy Kanaryjskie",
            ],
            ["Kwiecień – maj", "Japonia, Madera, Portugalia, Sycylia, Grecja na początku sezonu"],
            ["Czerwiec – sierpień", "Bali, Grecja, Chorwacja, Islandia, Sardynia"],
            ["Wrzesień – październik", "Włochy, Grecja, Madera, Mauritius, Japonia jesienią"],
            ["Listopad – grudzień", "Malediwy, Tajlandia, Wyspy Kanaryjskie, Mauritius"],
          ],
        },
      },
      {
        heading: "Podróż poślubna – kierunki",
        cards: [
          {
            heading: "Podróż poślubna na Malediwy",
            paragraphs: [
              "Jedna wyspa, jeden resort, dużo spokoju. Najważniejsze decyzje to wybór atolu, rodzaj willi i transfer – wodnosamolotem albo łodzią.",
            ],
          },
          {
            heading: "Podróż poślubna na Bali",
            paragraphs: [
              "Połączenie Ubud z wybrzeżem albo wyspami Gili. Najlepiej w porze suchej, mniej więcej od kwietnia do października.",
            ],
          },
          {
            heading: "Podróż poślubna na Mauritius",
            paragraphs: [
              "Plaże i wnętrze wyspy z wodospadami. Dobry kierunek, gdy chcecie plaży, ale też kilku dni zwiedzania.",
            ],
          },
          {
            heading: "Podróż poślubna we Włoszech",
            paragraphs: [
              "Wybrzeże Amalfi, Toskania albo Sycylia – bez długiego lotu, z dobrą kuchnią i małymi hotelami.",
            ],
          },
        ],
        links: [
          {
            label: "Malediwy – plan podróży",
            href: "/kierunki/malediwy",
          },
          {
            label: "Bali – plan podróży",
            href: "/kierunki/bali",
          },
          {
            label: "Mauritius – plan podróży",
            href: "/kierunki/mauritius",
          },
          {
            label: "Włochy – plan podróży",
            href: "/kierunki/wlochy",
          },
        ],
      },
      {
        heading: "Ile kosztuje podróż poślubna",
        paragraphs: [
          "Koszt wyjazdu zależy od kierunku, terminu i standardu noclegów. Orientacyjnie, zależnie od terminu, 10–14 dni dla 2 osób z lotami, noclegami, jedzeniem i atrakcjami to: Włochy (Wybrzeże Amalfitańskie, Sycylia) ok. 10 000–22 000 zł, Bali ok. 13 000–26 000 zł, Mauritius ok. 16 000–35 000 zł. Malediwy z noclegiem w resorcie zwykle zaczynają się od ok. 35 000 zł.",
          "Sam plan kosztuje od 449 zł (Lot + nocleg) do od 1290 zł (Pełny plan dzień po dniu). W formularzu podajesz budżet, a ja dobieram noclegi i loty tak, żeby się w nim zmieścić.",
        ],
      },
      {
        heading: "Łączenie dwóch kierunków",
        paragraphs: [
          "Popularne połączenia to Dubaj i Malediwy, Singapur i Bali, Tokio i Kioto z kilkoma dniami na Okinawie albo Bangkok z wyspami. Przy łączeniu sprawdzam, czy przesiadka w mieście pośrednim pozwala zostać tam 2–3 dni bez dopłaty do biletu.",
        ],
      },
      {
        heading: "Formalności",
        paragraphs: [
          "Przed wyjazdem sprawdźcie ważność paszportów, wymagania wjazdowe i wizowe oraz zalecane szczepienia. Aktualne informacje dla każdego kraju publikuje Ministerstwo Spraw Zagranicznych w serwisie gov.pl. W planie podaję, gdzie szukać informacji, ale nie zastępuje on oficjalnych źródeł.",
        ],
        links: [
          {
            label: "Informacje dla podróżujących – gov.pl",
            href: "https://www.gov.pl/web/dyplomacja/informacje-dla-podrozujacych",
          },
        ],
      },
      {
        heading: "Voucher jako prezent ślubny",
        paragraphs: [
          "Goście mogą podarować Wam voucher na plan podróży poślubnej – na konkretny pakiet albo na kwotę. Wy wybieracie kierunek i termin.",
        ],
        links: [
          {
            label: "Vouchery na plan podróży",
            href: "/vouchery",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Kiedy zamówić plan podróży poślubnej?",
        answer:
          "Najlepiej 4–8 miesięcy przed wyjazdem. Przy terminie w sezonie, na przykład na Malediwach w okolicy świąt, im wcześniej, tym większy wybór willi.",
      },
      {
        question: "Czy plan może być niespodzianką dla partnera?",
        answer:
          "Tak. Formularz wypełnia jedna osoba, a plan wysyłam tylko na jej adres. W uwagach napisz, że to niespodzianka.",
      },
      {
        question: "Jaki budżet podać w formularzu?",
        answer:
          "Podaj kwotę, którą chcecie wydać łącznie na loty, noclegi i atrakcje. Jeśli wybrany kierunek się w niej nie mieści, napiszę o tym i zaproponuję alternatywę.",
      },
      {
        question: "Czy połączysz dwa kraje w jednym planie?",
        answer:
          "Tak. To częsty wybór przy podróży poślubnej. Cena „od” w tym pakiecie wynika właśnie z takich tras.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Vouchery",
        href: "/vouchery",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
  },
  {
    slug: "vouchery",
    path: "/vouchery",
    title: "Voucher na podróż – plan w prezencie | Asystent w Podróży",
    description:
      "Voucher na plan podróży: prezent dla podróżnika na pakiet lub kwotę. Obdarowany wybiera kierunek i termin, plan dostaje w 24 h. Zamów voucher online.",
    keyphrase: "voucher na podróż",
    keyphrases: ["prezent dla podróżnika", "voucher na plan podróży", "prezent ślubny podróż"],
    h1: "Voucher na podróż – plan w prezencie",
    lead: "Voucher na podróż u mnie to prezent w postaci gotowego planu wyjazdu. Kupujesz go na wybrany pakiet albo na kwotę, a obdarowana osoba sama wybiera kierunek i termin.",
    breadcrumbLabel: "Vouchery",
    breadcrumbs: [],
    cta: {
      label: "Zamów voucher",
      href: "/#zamow",
    },
    image: {
      src: "/img/page-beach-sunset.jpg",
      alt: "Zachód słońca nad oceanem na tropikalnej plaży w Kostaryce – voucher na podróż jako prezent",
    },
    blocks: [
      {
        heading: "Prezent dla podróżnika, który nie kurzy się na półce",
        paragraphs: [
          "Sprawdza się na ślub, urodziny, rocznicę albo jako prezent dla rodziców, którzy od lat mówią, że kiedyś pojadą do Rzymu. Obdarowani nie muszą znać kierunku w dniu, w którym dostają voucher.",
        ],
      },
      {
        heading: "Jak działa voucher na plan podróży",
        cards: [
          {
            heading: "1. Wybierasz pakiet albo kwotę",
            paragraphs: [
              "Voucher może dotyczyć konkretnego pakietu, na przykład tygodnia w pełnym zakresie, albo kwoty, którą obdarowany wykorzysta na dowolny pakiet. Voucher kwotowy kupisz od 349 zł.",
            ],
          },
          {
            heading: "2. Dostajesz voucher mailem",
            paragraphs: [
              "Wysyłam PDF z kodem do wydrukowania lub przekazania online. Na voucherze mogę wpisać imię obdarowanego i krótką dedykację – podaj je w odpowiedzi na mail z potwierdzeniem.",
            ],
          },
          {
            heading: "3. Obdarowany wpisuje kod w formularzu",
            paragraphs: [
              "W ostatnim kroku formularza jest pole „Kod rabatowy lub voucher”. Plan dostaje w ciągu 24 godzin od wypełnienia formularza.",
            ],
          },
        ],
      },
      {
        heading: "Ważność i zasady",
        bullets: [
          "Ważność vouchera: 12 miesięcy od daty zakupu.",
          "Jeśli plan kosztuje więcej niż wartość vouchera, obdarowany dopłaca różnicę online.",
          "Jeśli kosztuje mniej, niewykorzystana kwota zostaje na kodzie i można ją wykorzystać przy kolejnym zamówieniu do końca ważności vouchera.",
        ],
      },
      {
        heading: "Voucher jako prezent ślubny",
        paragraphs: [
          "Para młoda może dostać voucher od kilku osób jednocześnie – na przykład od świadków i rodziny. Wtedy plan podróży poślubnej jest gotowy, zanim opadną emocje po weselu.",
        ],
        links: [
          {
            label: "Plan podróży poślubnej",
            href: "/podroz-poslubna",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Jak długo jest ważny voucher?",
        answer: "12 miesięcy od daty zakupu. Data ważności jest wpisana na voucherze.",
      },
      {
        question: "Czy obdarowany może wybrać dowolny kierunek?",
        answer: "Tak. Voucher nie jest przypisany do kraju ani terminu.",
      },
      {
        question: "Czy dostanę fakturę za voucher?",
        answer: "Tak, wystawiam fakturę bez VAT.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Podróż poślubna",
        href: "/podroz-poslubna",
      },
    ],
  },
  {
    slug: "wyjazd-firmowy",
    path: "/wyjazd-firmowy",
    title: "Organizacja wyjazdu firmowego – plan | Asystent w Podróży",
    description:
      "Organizacja wyjazdu firmowego i plan wyjazdu integracyjnego: program, noclegi, transport, kosztorys na osobę. Wycena po formularzu, od 890 zł, faktura.",
    keyphrase: "organizacja wyjazdu firmowego",
    keyphrases: ["plan wyjazdu integracyjnego", "wyjazd integracyjny dla firm plan"],
    h1: "Organizacja wyjazdu firmowego – plan dla zespołu",
    lead: "Przygotowuję plan wyjazdu firmowego lub integracyjnego, który Ty lub dział HR rezerwujecie samodzielnie. Dostajesz program, noclegi, transport i kosztorys na osobę. Cena od 890 zł, wycena po formularzu, z fakturą.",
    breadcrumbLabel: "Wyjazd firmowy",
    breadcrumbs: [],
    cta: {
      label: "Wypełnij formularz i poproś o wycenę",
      href: "/?pakiet=biz#zamow",
    },
    image: {
      src: "/img/page-team-retreat-hiking.jpg",
      alt: "Grupa wędrowców na górskim szlaku w Peru – przykład aktywnego wyjazdu firmowego",
    },
    blocks: [
      {
        heading: "Plan wyjazdu integracyjnego – co zawiera",
        bullets: [
          "Propozycję 1–2 kierunków dopasowanych do terminu, budżetu i liczby osób.",
          "Noclegi z salą lub przestrzenią na spotkanie, jeśli jest potrzebna.",
          "Transport grupowy: loty, autokar lub pociąg.",
          "Program dzień po dniu z czasem wolnym i opcjami dla osób, które nie chcą aktywności.",
          "Kosztorys całości i na osobę.",
          "Fakturę bez VAT.",
        ],
      },
      {
        heading: "Czego nie zawiera",
        paragraphs: [
          "Nie rezerwuję w imieniu firmy i nie jestem organizatorem turystyki w rozumieniu przepisów. Rezerwacje robi firma na podstawie planu. Jeśli potrzebujecie pełnej obsługi z pilotem, polecam biuro z ofertą dla firm.",
        ],
      },
      {
        heading: "Jak wygląda wycena",
        paragraphs: [
          "Wypełniasz formularz i wybierasz rodzaj wyjazdu „Wyjazd firmowy”. Nie płacisz od razu – po zapoznaniu się z formularzem wysyłam wycenę i zakres. Płatność następuje po akceptacji, a plan wysyłam w ciągu 5 dni roboczych od akceptacji wyceny. Przy większych grupach i wyjazdach zagranicznych termin ustalamy w wycenie.",
        ],
      },
      {
        heading: "Przykładowy scenariusz",
        paragraphs: [
          "Zespół 14 osób, 3 dni, wrzesień: Kraków – Zakopane. Pociąg, pensjonat z salą, jeden dzień w górach z wariantem łatwiejszym i trudniejszym, kolacja integracyjna, kosztorys na osobę.",
        ],
      },
    ],
    faq: [
      {
        question: "Dla ilu osób planujesz wyjazdy firmowe?",
        answer:
          "Najczęściej dla zespołów od 8 do 30 osób. Przy większych grupach napisz – sprawdzę, czy dam radę przygotować plan.",
      },
      {
        question: "Czy wystawiasz fakturę na firmę?",
        answer: "Tak, fakturę bez VAT. Dane firmy podajesz w ostatnim kroku formularza.",
      },
      {
        question: "Czy zaplanujesz wyjazd za granicę?",
        answer: "Tak. Dla grup najlepiej sprawdzają się kierunki z bezpośrednim lotem z Polski.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "O mnie",
        href: "/o-mnie",
      },
    ],
  },
  {
    slug: "przykladowy-plan",
    path: "/przykladowy-plan",
    title: "Przykładowy plan podróży PDF – zobacz | Asystent w Podróży",
    description:
      "Przykładowy plan podróży PDF: Lizbona i Algarve, 7 dni. Zobacz, jak wygląda plan podróży – loty, noclegi, dzień po dniu, kosztorys i linki. Pobierz.",
    keyphrase: "przykładowy plan podróży PDF",
    keyphrases: ["jak wygląda plan podróży", "plan podróży wzór"],
    h1: "Przykładowy plan podróży PDF",
    lead: "Tak wygląda plan podróży, który dostajesz mailem. Przykładowy plan dotyczy 7 dni w Portugalii w zakresie Pełny plan dzień po dniu. Druga wersja pokazuje wariant Lot + nocleg.",
    breadcrumbLabel: "Przykładowy plan",
    breadcrumbs: [],
    cta: {
      label: "Pobierz przykładowy plan (PDF)",
      href: "/przyklady/plan-pelny.pdf",
      download: true,
    },
    secondaryCta: {
      label: "Zobacz przykład: lot + nocleg",
      href: "/przyklady/plan-lot-nocleg.pdf",
      download: true,
    },
    image: {
      src: "/img/destination-portugal-lisbon-tram.jpg",
      alt: "Żółty tramwaj w dzielnicy Baixa w Lizbonie – kierunek z przykładowego planu podróży",
    },
    blocks: [
      {
        heading: "Jak wygląda plan podróży – zawartość",
        table: {
          head: ["Strona", "Co zawiera"],
          rows: [
            ["1. Strona tytułowa", "Kierunek, daty, liczba osób, spis treści z linkami do sekcji"],
            [
              "2. Podsumowanie",
              "Trasa z linkami do Google Maps, waluta, strefa czasowa, pogoda, dokumenty, budżet w tabeli",
            ],
            ["3. Loty", "Godziny, bagaż, cena orientacyjna, link do rezerwacji, kiedy rezerwować"],
            [
              "4. Noclegi",
              "Dwie bazy z uzasadnieniem lokalizacji, wyżywieniem i tańszą alternatywą",
            ],
            ["5. Transport", "Transfer z lotniska, pociąg, wynajem auta, transport lokalny"],
            [
              "6–8. Dzień po dniu",
              "Rano, popołudnie, wieczór, godziny otwarcia, ceny biletów, wskazówki",
            ],
            ["9. Kosztorys", "Wszystkie koszty łącznie i na osobę"],
            ["10. Checklista i kontakt", "Dokumenty, pakowanie, aplikacje, numer 112, ambasada RP"],
          ],
        },
      },
      {
        heading: "Wersja Lot + nocleg",
        paragraphs: [
          "Krótszy dokument ma 4 strony: stronę tytułową, loty, noclegi z wybranym wyżywieniem i kosztorys z kontaktem. Nie ma w nim planu zwiedzania – to dobry wybór, gdy wolisz zwiedzać bez harmonogramu.",
        ],
      },
      {
        heading: "Plan w telefonie i offline",
        paragraphs: [
          "PDF otworzysz w każdym telefonie. Po zapisaniu pliku plan działa bez internetu, a linki otwierają się, gdy masz zasięg. Dane w przykładzie są fikcyjne, a ceny orientacyjne.",
        ],
      },
    ],
    faq: [],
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
        label: "Portugalia – plan podróży",
        href: "/kierunki/portugalia",
      },
    ],
  },
  {
    slug: "o-mnie",
    path: "/o-mnie",
    title: "O mnie – asystent podróży online | Asystent w Podróży",
    description:
      "Kim jestem i jak pracuję: każdy plan przygotowuję osobiście, bez prowizji od hoteli. Dlaczego plan od człowieka, a nie z AI, i jak pracuję. Poznaj mnie.",
    keyphrase: "asystent podróży online",
    keyphrases: ["kto planuje podróże", "planer podróży"],
    h1: "O mnie – asystent podróży online",
    lead: "Jestem [UZUPEŁNIJ: imię] i przygotowuję indywidualne plany podróży online. Pracuję bez zespołu i bez prowizji od hoteli – każdy plan przygotowuję osobiście.",
    breadcrumbLabel: "O mnie",
    breadcrumbs: [],
    cta: {
      label: "Wybierz pakiet i zamów plan",
      href: "/#zamow",
    },
    image: {
      src: "/img/illustrations/about-route-landscape.svg",
      alt: "Ilustracja: trasa podróży z pinezkami prowadząca przez wzgórza ku górom",
    },
    blocks: [
      {
        heading: "Kim jestem",
        paragraphs: [
          "[UZUPEŁNIJ: 2–3 zdania o sobie – skąd doświadczenie w planowaniu podróży, ile krajów, jakie kierunki znasz najlepiej. Bez liczb, których nie da się potwierdzić].",
        ],
      },
      {
        heading: "Jak pracuję",
        bullets: [
          "Czytam cały formularz i uwagi, zanim zacznę szukać lotów.",
          "Sprawdzam dostępność i ceny w Twoich datach, a nie w „typowym” terminie.",
          "Nie biorę prowizji od obiektów, więc nie mam powodu polecać konkretnego hotelu.",
          "Każdą propozycję uzasadniam: dlaczego ta dzielnica, ten lot, ta kolejność dni.",
          "Po wysyłce odpowiadam na pytania mailowo, pon.–pt. 9:00–18:00.",
        ],
      },
      {
        heading: "Dlaczego plan od człowieka, a nie z AI",
        paragraphs: [
          "Z narzędzi AI też korzystam – do szybkiego przeglądu pomysłów. Plan, który wysyłam, sprawdzam jednak ręcznie.",
        ],
        cards: [
          {
            heading: "Realna dostępność i sezonowość",
            paragraphs: [
              "AI często podaje atrakcje zamknięte w danym miesiącu albo hotele bez wolnych pokoi. Sprawdzam to w Twoim terminie.",
            ],
          },
          {
            heading: "Czasy przejazdów i godziny otwarcia",
            paragraphs: [
              "Liczę, ile naprawdę trwa dojazd i czy zdążysz przed zamknięciem. To różnica między planem na papierze a dniem, który da się przejść.",
            ],
          },
          {
            heading: "Dopasowanie do Was",
            paragraphs: [
              "Biorę pod uwagę wiek dzieci, tempo, dietę, to, czy prowadzicie auto. Pytam, gdy czegoś nie wiem.",
            ],
          },
          {
            heading: "Odpowiedzi po wysyłce",
            paragraphs: [
              "Gdy lot zostanie przesunięty albo hotel podrożeje, piszesz do mnie i dostajesz konkretną alternatywę.",
            ],
          },
        ],
      },
      {
        heading: "Dane firmy",
        paragraphs: [
          "[UZUPEŁNIJ: nazwa firmy, adres, NIP]. Asystent w Podróży nie jest organizatorem turystyki – przygotowuję plan, rezerwacji dokonujesz samodzielnie.",
        ],
      },
    ],
    faq: [],
    related: [
      {
        label: "Jak to działa",
        href: "/jak-to-dziala",
      },
      {
        label: "Przykładowy plan PDF",
        href: "/przykladowy-plan",
      },
      {
        label: "FAQ",
        href: "/faq",
      },
    ],
  },
  {
    slug: "kierunki",
    path: "/kierunki",
    title: "Kierunki – plan podróży po kraju | Asystent w Podróży",
    description:
      "Kierunki, które planuję: Włochy, Hiszpania, Portugalia, Madera, Grecja, Japonia, Bali, Malediwy i inne. Kiedy jechać, ile dni, gdzie spać. Sprawdź.",
    keyphrase: "plan podróży kierunki",
    keyphrases: ["gdzie pojechać na urlop", "plan podróży po kraju"],
    h1: "Kierunki – indywidualny plan podróży po kraju",
    lead: "Planuję wyjazdy w Europie i dalej. Przy każdym kierunku znajdziesz informacje, kiedy jechać, ile dni wystarczy, jak dolecieć z Polski i gdzie spać – oraz przykładowy szkic 3 dni.",
    breadcrumbLabel: "Kierunki",
    breadcrumbs: [],
    cta: {
      label: "Zamów plan podróży",
      href: "/#zamow",
    },
    image: {
      src: "/img/page-italy-portofino-harbor.jpg",
      alt: "Kolorowe kamienice wokół portu z jachtami w Portofino – kierunki, które planuję",
    },
    blocks: [
      {
        heading: "Europa",
        links: [
          {
            label: "Włochy",
            href: "/kierunki/wlochy",
          },
          {
            label: "Hiszpania",
            href: "/kierunki/hiszpania",
          },
          {
            label: "Portugalia",
            href: "/kierunki/portugalia",
          },
          {
            label: "Madera",
            href: "/kierunki/madera",
          },
          {
            label: "Grecja",
            href: "/kierunki/grecja",
          },
          {
            label: "Chorwacja",
            href: "/kierunki/chorwacja",
          },
          {
            label: "Wyspy Kanaryjskie",
            href: "/kierunki/wyspy-kanaryjskie",
          },
          {
            label: "Islandia",
            href: "/kierunki/islandia",
          },
        ],
      },
      {
        heading: "Azja i Ocean Indyjski",
        links: [
          {
            label: "Japonia",
            href: "/kierunki/japonia",
          },
          {
            label: "Tajlandia",
            href: "/kierunki/tajlandia",
          },
          {
            label: "Bali",
            href: "/kierunki/bali",
          },
          {
            label: "Malediwy",
            href: "/kierunki/malediwy",
          },
          {
            label: "Mauritius",
            href: "/kierunki/mauritius",
          },
        ],
      },
      {
        heading: "Nie ma Twojego kierunku?",
        paragraphs: [
          "Planuję także inne kraje. W formularzu wybierz „Inny – wpiszę sam” albo „Nie wiem – zaproponuj mi”.",
        ],
      },
    ],
    faq: [],
    related: [
      {
        label: "Rodzaje wyjazdów",
        href: "/rodzaje",
      },
      {
        label: "Cennik",
        href: "/cennik",
      },
    ],
  },
  {
    slug: "rodzaje",
    path: "/rodzaje",
    title: "Rodzaje wyjazdów – plan na każdy styl | Asystent w Podróży",
    description:
      "Plan podróży z dziećmi, roadtrip, podróż solo, długi weekend i tani wyjazd. Zobacz, jak planuję każdy rodzaj wyjazdu. PDF w 24 h, od 149 zł.",
    keyphrase: "rodzaje wyjazdów plan",
    keyphrases: ["plan wyjazdu na zamówienie"],
    h1: "Rodzaje wyjazdów, które planuję",
    lead: "Inaczej planuję tydzień z dwójką małych dzieci, a inaczej samotny objazd autem. Wybierz rodzaj wyjazdu, żeby zobaczyć, na co zwracam uwagę.",
    breadcrumbLabel: "Rodzaje wyjazdów",
    breadcrumbs: [],
    cta: {
      label: "Zamów plan podróży",
      href: "/#zamow",
    },
    image: {
      src: "/img/cliffbay.jpg",
      alt: "Zatoka wśród klifów – różne rodzaje wyjazdów",
    },
    blocks: [
      {
        heading: "Wybierz rodzaj wyjazdu",
        links: [
          {
            label: "Podróż z dziećmi",
            href: "/rodzaje/podroz-z-dziecmi",
          },
          {
            label: "Roadtrip",
            href: "/rodzaje/roadtrip",
          },
          {
            label: "Podróż solo",
            href: "/rodzaje/podroz-solo",
          },
          {
            label: "Długi weekend",
            href: "/rodzaje/dlugi-weekend",
          },
          {
            label: "Tani wyjazd",
            href: "/rodzaje/tani-wyjazd",
          },
          {
            label: "Podróż poślubna",
            href: "/podroz-poslubna",
          },
          {
            label: "Wyjazd firmowy",
            href: "/wyjazd-firmowy",
          },
        ],
      },
    ],
    faq: [],
    related: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
      {
        label: "Cennik",
        href: "/cennik",
      },
    ],
  },
  {
    slug: "faq",
    path: "/faq",
    title: "FAQ – pytania o plan podróży i ceny | Asystent w Podróży",
    description:
      "Odpowiedzi na pytania o plan podróży: cena, czas realizacji 24 h, płatności, odstąpienie od umowy, poprawki, faktura, vouchery. Sprawdź, zanim zamówisz.",
    keyphrase: "plan podróży pytania",
    keyphrases: ["jak działa planer podróży", "FAQ plan podróży"],
    h1: "Pytania o plan podróży",
    lead: "Tu znajdziesz odpowiedzi na pytania, które dostaję najczęściej. Jeśli Twojego pytania nie ma, napisz na kontakt@asystentwpodrozy.pl.",
    breadcrumbLabel: "FAQ",
    breadcrumbs: [],
    cta: {
      label: "Wybierz pakiet i zamów plan",
      href: "/#zamow",
    },
    image: null,
    blocks: [],
    faq: [
      {
        question: "Czym różnisz się od biura podróży?",
        answer:
          "Biuro sprzedaje gotowe pakiety i samo organizuje wyjazd. Ja przygotowuję plan dopasowany do Ciebie, a rezerwacje robisz sam, bez marży pośrednika. Nie jestem organizatorem turystyki.",
      },
      {
        question: "Czy rezerwujesz loty i hotele?",
        answer:
          "Nie. Dostajesz plan z linkami do rezerwacji i rezerwujesz sam, na swoje dane. Dzięki temu znasz wszystkie warunki i masz kontakt bezpośrednio z przewoźnikiem i obiektem.",
      },
      {
        question: "Ile kosztuje plan i od czego zależy cena?",
        answer:
          "Od 149 do 1290 zł za cały wyjazd do 4 osób. Cena zależy od długości wyjazdu i zakresu: Lot + nocleg, Lot + nocleg + propozycje albo Pełny plan dzień po dniu. Pełny cennik jest w zakładce Cennik.",
      },
      {
        question: "Co dostanę w każdym zakresie?",
        answer:
          "Lot + nocleg: połączenia i 2–3 noclegi z linkami. Lot + nocleg + propozycje: dodatkowo transfery, transport lokalny, atrakcje i restauracje. Pełny plan: harmonogram każdego dnia z czasami przejazdów, mapami i budżetem dziennym.",
      },
      {
        question: "Jak szybko dostanę plan i co, jeśli zamówię w weekend?",
        answer:
          "Plan wysyłam w ciągu 24 godzin od płatności i kompletnego formularza. Jeśli muszę o coś dopytać, czas liczę od Twojej odpowiedzi. Termin 24 godzin liczę w dni robocze. Zamówienia złożone w sobotę, w niedzielę lub w święto realizuję do końca najbliższego dnia roboczego – zwykle w poniedziałek.",
      },
      {
        question: "Jakie metody płatności przyjmujesz?",
        answer:
          "BLIK, karty Visa i Mastercard, Przelewy24, Apple Pay i Google Pay. Płacisz od razu na stronie, jedną płatnością.",
      },
      {
        question: "Czy mogę odstąpić od umowy?",
        answer:
          "Tak, w ciągu 14 dni od zawarcia umowy, bez podania przyczyny. Jeśli w formularzu zażądasz rozpoczęcia usługi przed upływem tego terminu, a ja wykonam ją w pełni (wyślę gotowy plan), tracisz prawo do odstąpienia. Szczegóły są w Regulaminie.",
      },
      {
        question: "Czy mogę poprosić o poprawki?",
        answer:
          "Tak. W cenie każdego pakietu są 2 rundy poprawek. Wystarczy odpisać na maila z planem i napisać, co zmienić – poprawioną wersję wysyłam w ciągu 24 godzin w dni robocze.",
      },
      {
        question: "Czy plan zadziała na telefonie i offline?",
        answer:
          "Tak. PDF otworzysz w każdym telefonie, także bez internetu. Linki do rezerwacji i map działają, gdy masz zasięg.",
      },
      {
        question: "Czy ceny w planie są gwarantowane?",
        answer:
          "Nie. Podaję ceny orientacyjne na dzień przygotowania planu. Loty i noclegi zmieniają się codziennie, dlatego warto rezerwować w ciągu kilku dni od otrzymania planu.",
      },
      {
        question: "Czy planujesz wyjazdy z dziećmi, z psem, dla osób z ograniczoną mobilnością?",
        answer:
          "Tak. Napisz o tym w formularzu, w polu „Dodatkowe uwagi”. Sprawdzam łóżeczka i pokoje rodzinne, zasady przewozu psa i noclegi przyjazne zwierzętom, windy, dostępność wejść i odległości do pokonania pieszo.",
      },
      {
        question: "Jak działa voucher i jak długo jest ważny?",
        answer:
          "Voucher kupujesz na pakiet albo kwotę. Obdarowany wpisuje kod w ostatnim kroku formularza. Voucher jest ważny 12 miesięcy od daty zakupu.",
      },
      {
        question: "Czy sprawdzisz plan, który przygotowałem sam?",
        answer:
          "Tak. Pakiet Sprawdzenie Twojego planu kosztuje 79 zł. Odsyłam listę poprawek w ciągu 24 godzin.",
      },
      {
        question: "Czy wystawiasz fakturę?",
        answer:
          "Tak, fakturę bez VAT, bo korzystam ze zwolnienia z VAT. Dane do faktury podajesz w formularzu.",
      },
      {
        question: "Czy organizujesz wyjazdy firmowe?",
        answer:
          "Przygotowuję plan wyjazdu firmowego lub integracyjnego, który firma rezerwuje sama. Cena od 890 zł, wycena po formularzu.",
      },
      {
        question: "Kiedy zamówić plan podróży poślubnej?",
        answer: "Najlepiej 4–8 miesięcy przed wyjazdem, przy dalekich kierunkach raczej wcześniej.",
      },
      {
        question: "Czy podróż poślubna może być niespodzianką?",
        answer:
          "Tak. Plan wysyłam tylko na adres osoby, która zamawia. Napisz o niespodziance w uwagach.",
      },
      {
        question: "Jaki budżet podać przy podróży poślubnej?",
        answer:
          "Łączną kwotę na loty, noclegi i atrakcje. Dobieram propozycje tak, żeby się w niej zmieścić, a jeśli się nie da – piszę o tym.",
      },
      {
        question: "Czy połączysz dwa kierunki w podróży poślubnej?",
        answer:
          "Tak, na przykład Dubaj i Malediwy albo Singapur i Bali. Sprawdzam, czy postój w mieście przesiadkowym nie podnosi ceny biletu.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Jak to działa",
        href: "/jak-to-dziala",
      },
      {
        label: "Regulamin",
        href: "/regulamin",
      },
    ],
  },
];
