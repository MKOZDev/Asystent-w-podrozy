import type { ContentPage } from "@/content/pages/types";

export const tripKindPages: readonly ContentPage[] = [
  {
    slug: "podroz-z-dziecmi",
    path: "/rodzaje/podroz-z-dziecmi",
    title: "Podróż z dziećmi – plan wyjazdu | Asystent w Podróży",
    description:
      "Podróż z dziećmi – plan wyjazdu dopasowany do wieku dzieci: loty w dobrych godzinach, pokoje rodzinne, krótkie przejazdy. PDF w 24 h, od 149 zł.",
    keyphrase: "podróż z dziećmi plan",
    keyphrases: ["wakacje z dziećmi plan", "gdzie z dziećmi za granicę"],
    h1: "Podróż z dziećmi – plan wyjazdu dla rodziny",
    lead: "Plan podróży z dziećmi układam pod rytm dnia rodziny: drzemki, posiłki i krótsze przejazdy. Dostajesz loty w rozsądnych godzinach, noclegi z pokojem rodzinnym i atrakcje, które dzieci naprawdę zainteresują.",
    breadcrumbLabel: "Podróż z dziećmi",
    breadcrumbs: [
      {
        label: "Rodzaje wyjazdów",
        href: "/rodzaje",
      },
    ],
    cta: {
      label: "Zamów plan wyjazdu z dziećmi",
      href: "/#zamow",
    },
    image: {
      src: "/img/page-family-beach-walk.jpg",
      alt: "Sylwetki dorosłego i dziecka idących za rękę brzegiem morza – wyjazd z dziećmi",
    },
    blocks: [
      {
        heading: "Na co zwracam uwagę przy planie z dziećmi",
        bullets: [
          "Godziny lotów – unikam wylotów przed 6:00 i przylotów po 23:00, jeśli jest wybór.",
          "Noclegi z pokojem rodzinnym, łóżeczkiem lub dostawką, a przy dłuższym pobycie – z kuchnią i pralką.",
          "Przejazdy do 2–3 godzin dziennie, z przerwami.",
          "Atrakcje z biletami rodzinnymi i miejscami do odpoczynku w cieniu.",
          "Plażę z łagodnym wejściem do wody i blisko noclegu.",
        ],
      },
      {
        heading: "Wakacje z dziećmi – kierunki",
        cards: [
          {
            heading: "Dla małych dzieci (0–5 lat)",
            paragraphs: [
              "Krótki lot, jedna baza, ciepło bez upału: Wyspy Kanaryjskie, Kreta, Algarve w czerwcu lub wrześniu.",
            ],
          },
          {
            heading: "Dla dzieci w wieku szkolnym",
            paragraphs: [
              "Więcej zwiedzania: Rzym z Koloseum, Barcelona z akwarium i parkami, Islandia z wodospadami i gorącymi źródłami.",
            ],
          },
        ],
        links: [
          {
            label: "Wyspy Kanaryjskie",
            href: "/kierunki/wyspy-kanaryjskie",
          },
          {
            label: "Grecja",
            href: "/kierunki/grecja",
          },
          {
            label: "Portugalia",
            href: "/kierunki/portugalia",
          },
        ],
      },
      {
        heading: "Jaki zakres wybrać",
        paragraphs: [
          "Przy jednej bazie i plaży zwykle wystarczy Lot + nocleg + propozycje. Pełny plan dzień po dniu przydaje się przy zwiedzaniu z dziećmi, bo liczę czas dojścia, przerwy i godziny posiłków.",
        ],
      },
      {
        heading: "Przykład: Kreta z dwójką dzieci, 7 dni",
        paragraphs: [
          "Lot bezpośredni w ciągu dnia, hotel z pokojem rodzinnym i płytkim basenem na zachód od Chanii. Dzień zwiedzania Chanii rano, laguna Balos łodzią zamiast trudnego zejścia z parkingu, akwarium w Heraklionie na dzień z wiatrem.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy uwzględniasz wózek?",
        answer:
          "Tak. Napisz o nim w uwagach – sprawdzam schody, nawierzchnię i dostępność komunikacji.",
      },
      {
        question: "Czy cena zależy od liczby dzieci?",
        answer:
          "Nie. Cena dotyczy całego wyjazdu do 4 osób, w tym dzieci. Przy większej rodzinie przygotowuję indywidualną wycenę.",
      },
      {
        question: "Czy planujesz wyjazdy z psem?",
        answer:
          "Tak. Sprawdzam zasady przewozu w samolocie lub promie, noclegi przyjazne zwierzętom i wymagania weterynaryjne kraju docelowego.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
  },
  {
    slug: "roadtrip",
    path: "/rodzaje/roadtrip",
    title: "Roadtrip – plan trasy samochodem | Asystent w Podróży",
    description:
      "Roadtrip – plan trasy samochodem: odcinki dzienne, noclegi po drodze, wynajem auta, parkingi i opłaty. Plan PDF z linkami w 24 h, od 249 zł za wyjazd.",
    keyphrase: "roadtrip plan trasy",
    keyphrases: ["podróż samochodem plan trasy", "objazdówka autem plan"],
    h1: "Roadtrip – plan trasy samochodem",
    lead: "Plan trasy na roadtrip przygotowuję tak, żeby dzienny odcinek dało się przejechać bez pośpiechu i z przerwami na to, po co jedziesz. Dostajesz trasę dzień po dniu, noclegi po drodze i informacje o opłatach drogowych.",
    breadcrumbLabel: "Roadtrip",
    breadcrumbs: [
      {
        label: "Rodzaje wyjazdów",
        href: "/rodzaje",
      },
    ],
    cta: {
      label: "Zamów plan trasy",
      href: "/#zamow",
    },
    image: {
      src: "/img/page-italy-tuscany-road.jpg",
      alt: "Kręta droga z cyprysami wśród wzgórz Toskanii – przykład trasy na roadtrip",
    },
    blocks: [
      {
        heading: "Co zawiera plan roadtripu",
        bullets: [
          "Trasę podzieloną na dni, z kilometrami i realnym czasem jazdy.",
          "Noclegi z parkingiem albo informacją, gdzie zaparkować.",
          "Opłaty: winiety, bramki, strefy wjazdu do centrów miast.",
          "Postoje: punkty widokowe, krótkie szlaki, miejsca na obiad.",
          "Wynajem auta z porównaniem opcji i zwrot w innym miejscu, jeśli się opłaca.",
        ],
      },
      {
        heading: "Ile kilometrów dziennie",
        paragraphs: [
          "Przy zwiedzaniu po drodze planuję zwykle 150–250 km dziennie. Przy samej jeździe z punktu do punktu – więcej, ale nie codziennie. Co 3–4 dni proponuję dzień bez dłuższej jazdy.",
        ],
      },
      {
        heading: "Popularne trasy",
        cards: [
          {
            heading: "Islandia – Ring Road",
            paragraphs: ["Ok. 1300 km dookoła wyspy, 10–14 dni."],
          },
          {
            heading: "Andaluzja",
            paragraphs: ["Malaga, Ronda, białe miasteczka, Sewilla, Kordoba, Granada – 8–10 dni."],
          },
          {
            heading: "Toskania i Umbria",
            paragraphs: ["Siena, Val d’Orcia, Montepulciano, Asyż – 7–9 dni z 2 bazami."],
          },
        ],
        links: [
          {
            label: "Islandia – plan podróży",
            href: "/kierunki/islandia",
          },
          {
            label: "Hiszpania",
            href: "/kierunki/hiszpania",
          },
          {
            label: "Włochy",
            href: "/kierunki/wlochy",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Czy zaplanujesz roadtrip własnym autem z Polski?",
        answer: "Tak. Liczę wtedy także dojazd, winiety w krajach tranzytowych i nocleg po drodze.",
      },
      {
        question: "Który pakiet wybrać?",
        answer:
          "Przy trasie dłuższej niż 8 dni – Dłuższa podróż (9–14 dni). Najlepiej w zakresie Pełny plan dzień po dniu.",
      },
    ],
    related: [
      {
        label: "Plan podróży na 2 tygodnie",
        href: "/pakiety/2-tygodnie",
      },
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
  },
  {
    slug: "podroz-solo",
    path: "/rodzaje/podroz-solo",
    title: "Podróż solo – plan wyjazdu w pojedynkę | Asystent w Podróży",
    description:
      "Podróż solo – plan wyjazdu dla jednej osoby: bezpieczne dzielnice, noclegi z dobrą komunikacją, transport po zmroku. Plan PDF w 24 h, od 149 zł.",
    keyphrase: "podróż solo plan",
    keyphrases: ["wyjazd samemu plan", "podróż w pojedynkę"],
    h1: "Podróż solo – plan wyjazdu w pojedynkę",
    lead: "Plan podróży solo układam z myślą o jednej osobie: noclegi w dobrze skomunikowanych dzielnicach, powrót do hotelu bez długich spacerów po zmroku i miejsca, w których łatwo zjeść samemu.",
    breadcrumbLabel: "Podróż solo",
    breadcrumbs: [
      {
        label: "Rodzaje wyjazdów",
        href: "/rodzaje",
      },
    ],
    cta: {
      label: "Zamów plan podróży solo",
      href: "/#zamow",
    },
    image: {
      src: "/img/cliffbay.jpg",
      alt: "Zatoka wśród klifów – inspiracja na podróż solo",
    },
    blocks: [
      {
        heading: "Na co zwracam uwagę przy podróży solo",
        bullets: [
          "Nocleg blisko metra lub dworca, w dzielnicy, która jest ruchliwa także wieczorem.",
          "Przyloty w ciągu dnia, a jeśli wieczorem – transfer zamiast komunikacji z przesiadkami.",
          "Wycieczki grupowe na dzień, gdy chcesz poznać ludzi albo pojechać tam, gdzie trudno dotrzeć samemu.",
          "Restauracje z barem lub wspólnym stołem.",
          "Informacje o lokalnych numerach alarmowych i najbliższej placówce RP.",
        ],
      },
      {
        heading: "Kierunki na pierwszą podróż solo",
        paragraphs: [
          "Lizbona, Porto, Madera, Japonia i Islandia to kierunki, w których łatwo się poruszać i zwykle czuje się bezpiecznie. Przy dalszych wyjazdach dobrze sprawdza się Tajlandia z hostelami i wycieczkami grupowymi.",
        ],
        links: [
          {
            label: "Japonia",
            href: "/kierunki/japonia",
          },
          {
            label: "Madera",
            href: "/kierunki/madera",
          },
          {
            label: "Tajlandia",
            href: "/kierunki/tajlandia",
          },
        ],
      },
      {
        heading: "Ile to kosztuje",
        paragraphs: [
          "Cena planu jest taka sama dla jednej osoby, jak dla czterech. Przy podróży solo najczęściej wybierany jest City break w zakresie Pełny plan dzień po dniu (349 zł) albo tydzień w zakresie Lot + nocleg + propozycje (449 zł).",
        ],
      },
    ],
    faq: [
      {
        question: "Czy cena planu jest niższa dla jednej osoby?",
        answer: "Nie. Cena dotyczy wyjazdu, a ilość pracy przy planie jest podobna.",
      },
      {
        question: "Czy pomożesz z noclegiem w hostelu?",
        answer:
          "Tak. Napisz w uwagach, czy wolisz pokój wieloosobowy, czy prywatny pokój w hostelu.",
      },
    ],
    related: [
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
  },
  {
    slug: "dlugi-weekend",
    path: "/rodzaje/dlugi-weekend",
    title: "Długi weekend – gdzie jechać i plan | Asystent w Podróży",
    description:
      "Długi weekend – gdzie jechać na 3–4 dni z Polski i jak go zaplanować: loty, nocleg, plan zwiedzania. Plan city breaku w 24 h, od 149 zł za wyjazd.",
    keyphrase: "długi weekend gdzie",
    keyphrases: ["gdzie na długi weekend", "plan na długi weekend"],
    h1: "Długi weekend – gdzie jechać i jak go zaplanować",
    lead: "Na długi weekend najlepiej wybrać kierunek z bezpośrednim lotem do 3 godzin i nocleg blisko centrum. Plan długiego weekendu przygotowuję w pakiecie City break, od 149 zł za cały wyjazd.",
    breadcrumbLabel: "Długi weekend",
    breadcrumbs: [
      {
        label: "Rodzaje wyjazdów",
        href: "/rodzaje",
      },
    ],
    cta: {
      label: "Zamów plan na długi weekend",
      href: "/?pakiet=city&zakres=full#zamow",
    },
    image: {
      src: "/img/venice.jpg",
      alt: "Canal Grande w Wenecji – kierunek na długi weekend",
    },
    blocks: [
      {
        heading: "Gdzie na długi weekend",
        cards: [
          {
            heading: "Wiosną",
            paragraphs: ["Rzym, Lizbona, Barcelona, Sewilla – zanim zrobi się gorąco."],
          },
          {
            heading: "Latem",
            paragraphs: ["Wybrzeże Chorwacji, Malta, Kopenhaga, Islandia w krótkiej wersji."],
          },
          {
            heading: "Jesienią",
            paragraphs: ["Porto, Neapol, Ateny, Madera – nadal ciepło, mniej ludzi."],
          },
          {
            heading: "Zimą",
            paragraphs: ["Teneryfa i Gran Canaria na słońce, Wiedeń i Praga na jarmarki."],
          },
        ],
      },
      {
        heading: "Jak zaplanować długi weekend",
        bullets: [
          "Lot w piątek rano lub w czwartek wieczorem, powrót w niedzielę wieczorem lub w poniedziałek.",
          "Nocleg pieszo od głównych miejsc – oszczędzasz czas na dojazdy.",
          "Bilety na najważniejsze atrakcje z godziną wejścia.",
          "Jedna główna rzecz na dzień i czas wolny.",
        ],
      },
      {
        heading: "Terminy długich weekendów",
        paragraphs: [
          "Długie weekendy w 2027 roku: 1–3 stycznia (Nowy Rok w piątek), 27–29 marca (Wielkanoc), 1–3 maja (majówka, 3 Maja w poniedziałek), 27–30 maja (Boże Ciało w czwartek, z 1 dniem urlopu), 30 października – 1 listopada (Wszystkich Świętych w poniedziałek), 11–14 listopada (Święto Niepodległości w czwartek, z 1 dniem urlopu) i 24–26 grudnia (Wigilia w piątek).",
          "1 maja i 25 grudnia 2027 wypadają w sobotę, więc pracodawca wyznacza za nie inny dzień wolny. Jeśli wypadnie w piątek albo poniedziałek, zrobisz z niego kolejny długi weekend.",
        ],
      },
    ],
    faq: [
      {
        question: "Kiedy zamówić plan na długi weekend?",
        answer:
          "Najlepiej 6–8 tygodni przed wyjazdem. Na majówkę i długi weekend czerwcowy loty drożeją szybko.",
      },
      {
        question: "Czy 3 dni to dużo czasu?",
        answer: "Na jedno miasto wystarczy. Dwa miasta proponuję tylko, gdy są blisko siebie.",
      },
    ],
    related: [
      {
        label: "Plan city breaku",
        href: "/pakiety/city-break",
      },
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
  },
  {
    slug: "tani-wyjazd",
    path: "/rodzaje/tani-wyjazd",
    title: "Tani wyjazd – plan w niskim budżecie | Asystent w Podróży",
    description:
      "Tani wyjazd – plan podróży w niskim budżecie: tanie loty, noclegi z kuchnią, darmowe atrakcje i transport lokalny. Plan PDF w 24 h, od 149 zł.",
    keyphrase: "tani wyjazd plan",
    keyphrases: ["tanie wakacje plan", "wyjazd za granicę w niskim budżecie"],
    h1: "Tani wyjazd – plan podróży w niskim budżecie",
    lead: "Plan taniego wyjazdu zaczynam od budżetu, który podajesz w formularzu, a nie od kierunku. Szukam tanich lotów w elastycznych datach, noclegów z kuchnią i atrakcji, za które nie trzeba płacić.",
    breadcrumbLabel: "Tani wyjazd",
    breadcrumbs: [
      {
        label: "Rodzaje wyjazdów",
        href: "/rodzaje",
      },
    ],
    cta: {
      label: "Zamów plan taniego wyjazdu",
      href: "/?pakiet=week&zakres=flight#zamow",
    },
    image: {
      src: "/img/page-rocky-coastline-aerial.jpg",
      alt: "Skaliste wybrzeże z przejrzystą wodą z lotu ptaka – inspiracja na tani wyjazd",
    },
    blocks: [
      {
        heading: "Jak obniżam koszt wyjazdu",
        bullets: [
          "Elastyczne daty – przesunięcie wylotu o dzień często zmienia cenę biletu.",
          "Tanie linie z bagażem dopasowanym do potrzeb, bez zbędnych dopłat.",
          "Nocleg z kuchnią albo w dzielnicy obok centrum.",
          "Bilety okresowe na komunikację i karty miejskie, jeśli się opłacają.",
          "Darmowe muzea w wybrane dni, punkty widokowe, szlaki i plaże.",
        ],
      },
      {
        heading: "Który zakres wybrać",
        paragraphs: [
          "Najtańszy jest Lot + nocleg: od 149 zł za city break i 249 zł za tydzień. Przy ograniczonym budżecie warto jednak rozważyć Lot + nocleg + propozycje – lista darmowych i tanich atrakcji zwykle zwraca różnicę.",
        ],
      },
      {
        heading: "Kierunki na tani wyjazd",
        paragraphs: [
          "Poza sezonem: Portugalia, Grecja, Wyspy Kanaryjskie zimą (bez świąt). Dalej: Tajlandia, gdzie noclegi i jedzenie są tanie, choć lot kosztuje więcej.",
        ],
        links: [
          {
            label: "Portugalia",
            href: "/kierunki/portugalia",
          },
          {
            label: "Grecja",
            href: "/kierunki/grecja",
          },
          {
            label: "Tajlandia",
            href: "/kierunki/tajlandia",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Czy plan za 149 zł się opłaca przy tanim wyjeździe?",
        answer:
          "Zależy od wyjazdu. Jeśli dzięki elastycznym datom i lepszemu noclegowi oszczędzasz więcej niż koszt planu, tak. Jeśli masz już tanie loty, wybierz Sprawdzenie Twojego planu za 79 zł.",
      },
      {
        question: "Jak podać budżet?",
        answer:
          "W kroku 2 formularza ustawiasz orientacyjny budżet na cały wyjazd. Planuję tak, żeby się w nim zmieścić.",
      },
    ],
    related: [
      {
        label: "Sprawdzenie planu",
        href: "/pakiety/sprawdzenie-planu",
      },
      {
        label: "Cennik",
        href: "/cennik",
      },
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
  },
];
