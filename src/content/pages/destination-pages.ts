import type { ContentPage } from "@/content/pages/types";

export const destinationPages: readonly ContentPage[] = [
  {
    slug: "wlochy",
    path: "/kierunki/wlochy",
    title: "Włochy plan podróży – kiedy jechać | Asystent w Podróży",
    description:
      "Włochy – plan podróży na 3, 7 lub 14 dni: kiedy jechać, gdzie spać w Rzymie, Florencji i na Amalfi, szkic 3 dni. Plan PDF w 24 h, od 149 zł.",
    keyphrase: "Włochy plan podróży",
    keyphrases: ["Włochy co zobaczyć", "Włochy ile dni", "Włochy kiedy jechać"],
    h1: "Włochy – indywidualny plan podróży",
    lead: "Włochy to kierunek, który da się zaplanować na weekend w Rzymie albo na dwa tygodnie od Wenecji po Sycylię. Plan podróży po Włoszech układam tak, żeby nie stać w kolejkach i nie spędzać połowy dnia w pociągu.",
    breadcrumbLabel: "Włochy",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Włochy",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-italy-positano.jpg",
      alt: "Kolorowe domy Positano na stromym zboczu nad Morzem Śródziemnym, Wybrzeże Amalfitańskie",
    },
    blocks: [
      {
        heading: "Kiedy jechać do Włoch",
        paragraphs: [
          "Najlepsze miesiące to kwiecień–czerwiec oraz wrzesień–październik. Jest ciepło, ale da się zwiedzać w ciągu dnia. W lipcu i sierpniu w Rzymie i Florencji upał często przekracza 35 °C, a wokół 15 sierpnia (Ferragosto) część lokali w miastach jest zamknięta, a wybrzeża są pełne.",
          "Zimą dobrze sprawdzają się miasta: Rzym, Bolonia, Turyn. Wybrzeże Amalfi i Cinque Terre poza sezonem są spokojne, ale część hoteli i promów nie działa.",
        ],
      },
      {
        heading: "Włochy – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Jedno miasto bez pośpiechu: Rzym, Florencja z Pizą albo Wenecja z wyspami Murano i Burano.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Dwa miejsca: Rzym i Florencja pociągiem w 1,5 godziny albo Neapol z wybrzeżem Amalfi i Capri. Na Toskanię z autem warto przeznaczyć co najmniej 3 noce w jednej bazie.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Trasa z północy na południe: Wenecja, Florencja, Toskania, Rzym i Amalfi albo Sycylia objazdem autem z noclegami w 3–4 miejscach.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się do Włoch z Polski",
        paragraphs: [
          "Do Rzymu, Mediolanu, Bergamo, Bolonii, Neapolu, Wenecji, na Sycylię i do Apulii latają bezpośrednie połączenia z kilku polskich lotnisk. Rozkład zmienia się sezonowo, dlatego w planie podaję połączenia aktualne w Twoim terminie.",
          "Przy wyjazdach na północ Włoch rozważam też dojazd autem, zwłaszcza z południa Polski i z dziećmi.",
        ],
      },
      {
        heading: "Gdzie spać we Włoszech",
        cards: [
          {
            heading: "Rzym",
            paragraphs: [
              "Monti i okolice Termini to dobry dostęp do metra, Trastevere ma klimat, ale wieczorem bywa głośno. Prati jest spokojne i blisko Watykanu.",
            ],
          },
          {
            heading: "Florencja",
            paragraphs: [
              "Centrum w obrębie murów pozwala chodzić wszędzie pieszo. Oltrarno jest cichsze i ma lepsze restauracje dla miejscowych.",
            ],
          },
          {
            heading: "Wybrzeże Amalfi",
            paragraphs: [
              "Positano wygląda jak z pocztówki, ale ma dużo schodów i wysokie ceny. Sorrento jest wygodniejszą bazą z promami i pociągiem do Pompejów.",
            ],
          },
          {
            heading: "Toskania",
            paragraphs: [
              "Agroturystyka między Sieną a Florencją, z autem. Do zabytkowych centrów nie wjeżdżaj – obowiązują strefy ZTL z mandatami.",
            ],
          },
        ],
      },
      {
        heading: "Włochy – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Rzymu w maju, dla pary, w umiarkowanym tempie."],
        cards: [
          {
            heading: "Dzień 1: Starożytny Rzym",
            paragraphs: [
              "Koloseum z biletem na wyznaczoną godzinę, Forum Romanum i Palatyn. Po południu Monti, wieczorem spacer na Piazza Navona.",
            ],
          },
          {
            heading: "Dzień 2: Watykan i Prati",
            paragraphs: [
              "Muzea Watykańskie rano, z rezerwacją. Bazylika św. Piotra, obiad w Prati, wieczór na Zatybrzu.",
            ],
          },
          {
            heading: "Dzień 3: Barok i widoki",
            paragraphs: [
              "Fontanna di Trevi przed 8:00, Panteon, Schody Hiszpańskie. Zachód słońca z Pincio nad Piazza del Popolo.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Włochy – na co uważać przy planowaniu",
        paragraphs: [
          "Najczęstszy błąd to zbyt wiele miast w zbyt krótkim czasie. Pociągi Frecciarossa i Italo są szybkie, ale każda zmiana hotelu zabiera pół dnia: wymeldowanie, dojazd na dworzec, przejazd, zameldowanie. Przy tygodniu proponuję dwie bazy, nie cztery.",
          "Drugi błąd to bilety kupowane na miejscu. Koloseum, Muzea Watykańskie, Galeria Uffizi i Ostatnia Wieczerza w Mediolanie mają limity wejść i w sezonie wyprzedają się na kilka tygodni naprzód. W planie podaję linki do oficjalnej sprzedaży i godzinę, na którą warto rezerwować.",
        ],
        bullets: [
          "W kościołach obowiązuje zakrycie ramion i kolan – dotyczy to także Bazyliki św. Piotra.",
          "W wielu miastach do ceny noclegu dochodzi opłata miejska płatna na miejscu.",
          "W restauracjach w Rzymie i Wenecji sprawdzaj, czy w cenie jest coperto, czyli opłata za nakrycie.",
          "Pociągi regionalne kupujesz bez miejscówki, ale bilet trzeba skasować przed wejściem do wagonu.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd do Włoch orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień we Włoszech dla 2 osób to ok. 6 000–13 500 zł. Składa się na to: loty z Polski 600–2000 zł, noclegi na 7 nocy 2800–6000 zł, pociągi i transport lokalny 400–1000 zł, jedzenie 2000–3500 zł, bilety do muzeów i atrakcje 400–1000 zł. Najtaniej jest w marcu, kwietniu (poza Wielkanocą), październiku i listopadzie; najdrożej w sierpniu i na Wybrzeżu Amalfitańskim.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy Muzea Watykańskie są otwarte w niedzielę?",
        answer:
          "Zwykle nie – otwarte są tylko w ostatnią niedzielę miesiąca, wtedy z darmowym wejściem i długą kolejką. W planie ustawiam je w dzień powszedni, rano.",
      },
      {
        question: "Czy w Toskanii potrzebne jest auto?",
        answer:
          "Do zwiedzania miasteczek i winnic tak. Florencję, Sienę i Pizę połączysz też pociągiem i autobusem.",
      },
      {
        question: "Jak poruszać się po Cinque Terre?",
        answer:
          "Pociągiem między pięcioma wioskami, a w sezonie także łodzią. Część szlaków między wioskami bywa zamknięta po osuwiskach – sprawdzam to przed wysłaniem planu.",
      },
    ],
    related: [
      {
        label: "Plan city breaku",
        href: "/pakiety/city-break",
      },
      {
        label: "Podróż poślubna",
        href: "/podroz-poslubna",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Włochy bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "hiszpania",
    path: "/kierunki/hiszpania",
    title: "Hiszpania plan podróży – co zobaczyć | Asystent w Podróży",
    description:
      "Hiszpania – plan podróży: Barcelona, Madryt, Andaluzja. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni. Plan PDF z linkami w 24 h, od 149 zł.",
    keyphrase: "Hiszpania plan podróży",
    keyphrases: ["Hiszpania co zobaczyć", "Hiszpania ile dni", "Hiszpania kiedy jechać"],
    h1: "Hiszpania – indywidualny plan podróży",
    lead: "Hiszpania daje dużo możliwości na jeden urlop: city break w Barcelonie, Andaluzję z Alhambrą albo tydzień na wybrzeżu z wycieczkami. Plan podróży po Hiszpanii zaczynam od tego, ile chcesz zwiedzać, a ile leżeć na plaży.",
    breadcrumbLabel: "Hiszpania",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Hiszpania",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-spain-granada-alhambra.jpg",
      alt: "Pałac Alhambra w Grenadzie na zalesionym wzgórzu, w tle ośnieżone szczyty Sierra Nevada",
    },
    blocks: [
      {
        heading: "Kiedy jechać do Hiszpanii",
        paragraphs: [
          "Na zwiedzanie najlepsze są kwiecień–czerwiec i wrzesień–październik. Latem w Sewilli i Kordobie temperatury przekraczają 40 °C, więc zwiedzanie przenosi się na rano i wieczór.",
          "Na plażę: od czerwca do września na Costa del Sol i Costa Blanca. Barcelona w sierpniu jest tłoczna, a część lokalnych restauracji ma urlop.",
        ],
      },
      {
        heading: "Hiszpania – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: ["Barcelona albo Madryt z jednodniowym wyjazdem do Toledo lub Segowii."],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Andaluzja: Malaga, Granada, Sewilla, Kordoba. Między miastami najwygodniej jeździć pociągiem lub autobusem, auto przydaje się na białe miasteczka.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Madryt z Andaluzją, albo Barcelona z Walencją i wybrzeżem. Możliwe też połączenie z Majorką promem lub krótkim lotem.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się do Hiszpanii z Polski",
        paragraphs: [
          "Bezpośrednie loty z Polski obsługują między innymi Barcelonę, Madryt, Malagę, Alicante, Walencję i Palmę. Część połączeń działa tylko w sezonie.",
          "Na Andaluzję często opłaca się przylot do Malagi i powrót z Sewilli – sprawdzam, czy taka kombinacja nie podnosi ceny.",
        ],
      },
      {
        heading: "Gdzie spać w Hiszpanii",
        cards: [
          {
            heading: "Barcelona",
            paragraphs: [
              "Eixample ma dobrą komunikację i spokojniejsze noce. Gràcia jest lokalna i ma dużo placów. Okolice Las Ramblas odradzam przez hałas i kieszonkowców.",
            ],
          },
          {
            heading: "Sewilla",
            paragraphs: [
              "Santa Cruz i centrum, żeby chodzić pieszo, Triana po drugiej stronie rzeki – trochę taniej i bardziej lokalnie.",
            ],
          },
          {
            heading: "Granada",
            paragraphs: [
              "Albaicín ma widok na Alhambrę, ale strome uliczki. Z walizką wygodniej w centrum przy katedrze.",
            ],
          },
        ],
      },
      {
        heading: "Hiszpania – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Barcelony w październiku, pierwsza wizyta."],
        cards: [
          {
            heading: "Dzień 1: Gaudí",
            paragraphs: [
              "Sagrada Família z biletem na rano, spacer przez Eixample obok Casa Batlló i Casa Milà. Wieczór w Gràcii.",
            ],
          },
          {
            heading: "Dzień 2: Stare miasto i plaża",
            paragraphs: [
              "Dzielnica Gotycka, El Born, Muzeum Picassa. Po południu Barceloneta, kolacja w porcie.",
            ],
          },
          {
            heading: "Dzień 3: Park i wzgórze",
            paragraphs: [
              "Park Güell z biletem na godzinę, potem Montjuïc kolejką linową i zachód słońca przy Bunkers del Carmel.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Hiszpania – praktyczne wskazówki",
        paragraphs: [
          "Hiszpania ma świetną kolej dużych prędkości. Madryt–Sewilla to ok. 2,5 godziny, Madryt–Barcelona ok. 3 godzin, więc przy dłuższym wyjeździe często opłaca się pociąg zamiast lotu krajowego. Bilety AVE i tańszych przewoźników tanieją, gdy kupujesz je z wyprzedzeniem.",
          "W Barcelonie i Madrycie wiele muzeów ma godziny bezpłatnego wstępu, zwykle wieczorem lub w niedzielę po południu. W planie zaznaczam je, jeśli pasują do Twojego rytmu dnia.",
        ],
        bullets: [
          "Sagrada Família, Park Güell i Alhambra sprzedają bilety na konkretną godzinę – bez rezerwacji często nie wejdziesz.",
          "W sierpniu w mniejszych miastach część rodzinnych restauracji jest zamknięta na urlop.",
          "Na Costa del Sol i w Andaluzji auto ułatwia dojazd do białych miasteczek, ale w centrach Sewilli i Granady parkowanie jest trudne.",
          "W Barcelonie uważaj na kieszonkowców w metrze i przy Las Ramblas.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd do Hiszpanii orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień w Hiszpanii dla 2 osób to ok. 5 500–12 500 zł. Składa się na to: loty z Polski 600–2000 zł, noclegi na 7 nocy 2500–5500 zł, pociągi, autobusy lub auto 300–900 zł, jedzenie 1800–3200 zł, bilety i atrakcje 300–800 zł. Andaluzja i Walencja są zwykle tańsze niż Barcelona i Baleary w lipcu i sierpniu.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Kiedy kupić bilety do Alhambry?",
        answer:
          "Najlepiej od razu po rezerwacji lotu. W sezonie wejściówki do Pałaców Nasrydów wyprzedają się z kilkutygodniowym wyprzedzeniem. Podaję link do oficjalnej sprzedaży.",
      },
      {
        question: "O której Hiszpanie jedzą kolację?",
        answer:
          "Zwykle po 20:30–21:00. Wiele restauracji między 16:00 a 20:00 nie podaje ciepłych dań, więc uwzględniam to w planie dnia.",
      },
      {
        question: "Czy po Andaluzji jeździć autem?",
        answer:
          "Między dużymi miastami wygodny jest pociąg. Auto przydaje się na białe miasteczka i Rondę.",
      },
      {
        question: "Ile dni na Andaluzję?",
        answer:
          "Na Sewillę, Granadę, Kordobę i Malagę – minimum 7 dni. Z Rondą i białymi miasteczkami lepiej 9–10 dni. Przy krótszym wyjeździe wybieram dwa miasta, a resztę zostawiam na następny raz.",
      },
      {
        question: "Barcelona czy Madryt na pierwszy city break?",
        answer:
          "Barcelona, jeśli chcesz połączyć zwiedzanie z plażą i architekturą Gaudiego. Madryt, jeśli bardziej interesują Cię muzea, jedzenie i wycieczki do Toledo czy Segowii.",
      },
    ],
    related: [
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Hiszpania bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "portugalia",
    path: "/kierunki/portugalia",
    title: "Portugalia plan podróży – ile dni | Asystent w Podróży",
    description:
      "Portugalia – plan podróży: Lizbona, Porto, Algarve. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF z linkami w 24 h, od 149 zł za wyjazd.",
    keyphrase: "Portugalia plan podróży",
    keyphrases: ["Portugalia co zobaczyć", "Portugalia ile dni", "Portugalia kiedy jechać"],
    h1: "Portugalia – indywidualny plan podróży",
    lead: "Portugalia jest na tyle mała, że w tydzień połączysz Lizbonę z wybrzeżem Algarve, a w dwa tygodnie przejedziesz kraj z północy na południe. Plan podróży po Portugalii zawsze zaczynam od decyzji, gdzie potrzebne jest auto, a gdzie nie.",
    breadcrumbLabel: "Portugalia",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Portugalia",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-portugal-lisbon-tram.jpg",
      alt: "Żółty zabytkowy tramwaj wśród kamienic dzielnicy Baixa w Lizbonie w słoneczny dzień",
    },
    blocks: [
      {
        heading: "Kiedy jechać do Portugalii",
        paragraphs: [
          "Kwiecień–czerwiec i wrzesień–październik to dobry czas na zwiedzanie i plaże. Latem w Lizbonie jest ciepło, ale nie tak gorąco jak w Hiszpanii, za to w głębi lądu, na przykład w Alentejo, upał jest duży.",
          "Ocean w Algarve jest chłodniejszy niż Morze Śródziemne – latem zwykle ok. 20 °C. Zimą Lizbona i Porto sprawdzają się na city break, choć zdarzają się deszczowe tygodnie.",
        ],
      },
      {
        heading: "Portugalia – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: ["Lizbona z jednodniowym wyjazdem do Sintry albo Porto z rejsem po Duero."],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Lizbona i Algarve: 3 noce w stolicy, pociąg na południe, 4 noce na wybrzeżu z autem na kilka dni.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Porto, dolina Duero, Coimbra, Lizbona, Alentejo i Algarve. Taką trasę planuję z autem od Porto i jego zwrotem w Faro.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się do Portugalii z Polski",
        paragraphs: [
          "Do Lizbony, Porto i Faro latają bezpośrednie połączenia z kilku polskich lotnisk. Często opłaca się przylot do jednego miasta i wylot z innego – w planie porównuję obie opcje.",
        ],
      },
      {
        heading: "Gdzie spać w Portugalii",
        cards: [
          {
            heading: "Lizbona",
            paragraphs: [
              "Chiado i Baixa to płaski teren i dobre metro. Alfama ma klimat, ale strome uliczki i schody – z walizką bywa trudno.",
            ],
          },
          {
            heading: "Porto",
            paragraphs: [
              "Ribeira nad rzeką jest najbardziej malownicza i najgłośniejsza. Baixa i okolice Bolhão są wygodniejsze.",
            ],
          },
          {
            heading: "Algarve",
            paragraphs: [
              "Lagos na zachodzie ma najwięcej klifów i plaż w zasięgu spaceru. Tavira na wschodzie jest spokojniejsza i lepsza dla rodzin.",
            ],
          },
        ],
      },
      {
        heading: "Portugalia – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Lizbony w maju, w umiarkowanym tempie."],
        cards: [
          {
            heading: "Dzień 1: Baixa, Chiado, Alfama",
            paragraphs: [
              "Praça do Comércio, Rua Augusta, zamek św. Jerzego. Wieczór w Alfamie z fado – z rezerwacją.",
            ],
          },
          {
            heading: "Dzień 2: Belém",
            paragraphs: [
              "Klasztor Hieronimitów na otwarcie, Pastéis de Belém, Wieża Belém. Zachód słońca z Miradouro de Santa Catarina.",
            ],
          },
          {
            heading: "Dzień 3: Sintra",
            paragraphs: [
              "Pociąg z Rossio, pałac Pena z wejściem na wyznaczoną godzinę, Quinta da Regaleira. Powrót na kolację w Lizbonie.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Portugalia – praktyczne wskazówki",
        paragraphs: [
          "Lizbona i Porto są położone na wzgórzach. Plan dnia układam tak, żeby schodzić w dół, a pod górę podjeżdżać tramwajem, windą lub kolejką. Przy dzieciach i wózku to robi dużą różnicę.",
          "Pociągi dalekobieżne CP między Lizboną, Porto i Algarve mają miejsca numerowane. Bilety najtaniej kupić online kilka dni wcześniej, zwłaszcza w piątki i niedziele.",
        ],
        bullets: [
          "Na autostradach w Portugalii działa system elektronicznych opłat – przy wynajmie auta zapytaj o urządzenie do automatycznego poboru.",
          "W restauracjach przystawki podane na stół (pieczywo, oliwki, ser) są płatne, jeśli je zjesz.",
          "Pałace w Sintrze i klasztor w Belém mają wejścia na godzinę – rezerwuj na otwarcie.",
          "Kąpiel w oceanie wymaga uwagi na fale i flagi ratowników, zwłaszcza na zachodnim wybrzeżu.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd do Portugalii orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień w Portugalii dla 2 osób to ok. 5 000–11 500 zł. Składa się na to: loty z Polski 800–2200 zł, noclegi na 7 nocy 2200–5000 zł, pociągi i transport lokalny 300–800 zł, jedzenie 1500–2800 zł, bilety i atrakcje 200–600 zł. Jedzenie poza ścisłym centrum Lizbony i Porto jest wyraźnie tańsze niż w zachodniej Europie, a najdroższe noclegi są latem w Algarve.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy w Lizbonie potrzebne jest auto?",
        answer:
          "Nie. Metro, tramwaje i pociągi wystarczą, a parkowanie jest drogie i trudne. Auto przydaje się dopiero w Algarve albo w Alentejo.",
      },
      {
        question: "Czy połączysz Portugalię z Maderą?",
        answer:
          "Tak, z przesiadką w Lizbonie. Maderę opisuję na osobnej stronie, bo to zupełnie inny wyjazd.",
      },
      {
        question: "Ile dni na Algarve?",
        answer:
          "Na zachodnią część wybrzeża wystarczą 3–4 dni. Cały pas od Sagres po Tavirę to raczej tydzień.",
      },
      {
        question: "Lizbona czy Porto na pierwszy raz?",
        answer:
          "Lizbona ma więcej do zobaczenia i lepsze połączenia z resztą kraju. Porto jest mniejsze, spokojniejsze i dobrze łączy się z doliną Duero. Na tydzień można zobaczyć oba miasta pociągiem.",
      },
      {
        question: "Kiedy jest najcieplej w Algarve?",
        answer:
          "Od czerwca do września, z temperaturami powietrza zwykle powyżej 25 °C. Woda nawet wtedy rzadko przekracza 21–22 °C.",
      },
    ],
    related: [
      {
        label: "Przykładowy plan: Lizbona i Algarve",
        href: "/przykladowy-plan",
      },
      {
        label: "Madera – plan podróży",
        href: "/kierunki/madera",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Portugalia bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "madera",
    path: "/kierunki/madera",
    title: "Madera plan podróży – kiedy jechać | Asystent w Podróży",
    description:
      "Madera – plan podróży: lewady, Pico Ruivo, Funchal. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni z autem. Plan PDF w 24 h, od 149 zł za wyjazd.",
    keyphrase: "Madera plan podróży",
    keyphrases: ["Madera co zobaczyć", "Madera ile dni", "Madera kiedy jechać"],
    h1: "Madera – indywidualny plan podróży",
    lead: "Madera to wyspa na szlaki, punkty widokowe i krótkie przejazdy autem przez tunele. Plan podróży na Maderę układam pod pogodę: inaczej jest na słonecznym południu, inaczej na wilgotnej północy i w górach.",
    breadcrumbLabel: "Madera",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Madera",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-portugal-madeira-levada.jpg",
      alt: "Wąska ścieżka wzdłuż lewady w gęstym, zielonym lesie wawrzynowym na Maderze",
    },
    blocks: [
      {
        heading: "Kiedy jechać na Maderę",
        paragraphs: [
          "Madera ma łagodny klimat przez cały rok, zwykle 17–25 °C na wybrzeżu. Najsuchsze są miesiące od maja do września. Zimą częściej pada, zwłaszcza na północy i w górach, ale w Funchal nadal bywa ciepło.",
          "Na szlaki górskie najlepszy jest okres od wiosny do jesieni. W górach temperatura może być o 10 stopni niższa niż na wybrzeżu.",
        ],
      },
      {
        heading: "Madera – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Funchal, jedna lewada i wschód słońca na Pico do Arieiro. Na więcej nie wystarczy czasu.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Optymalna długość: 2 bazy noclegowe, auto na cały pobyt, 4–5 szlaków i dzień odpoczynku nad basenem naturalnym.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Madera z Porto Santo (prom lub krótki lot) albo z Lizboną na początku lub na końcu.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się na Maderę z Polski",
        paragraphs: [
          "W sezonie działają bezpośrednie loty z kilku polskich lotnisk do Funchal. Poza nimi lecisz z przesiadką, najczęściej w Lizbonie.",
          "Lotnisko w Funchal bywa zamykane przy silnym wietrze, a samoloty lądują wtedy na Porto Santo lub w Lizbonie. W planie uwzględniam zapas czasu przed lotem powrotnym.",
        ],
      },
      {
        heading: "Gdzie spać na Maderze",
        cards: [
          {
            heading: "Funchal",
            paragraphs: [
              "Najwięcej restauracji i wygodna baza na wschodnią część wyspy. Zone Velha jest najbardziej klimatyczna.",
            ],
          },
          {
            heading: "Południowy zachód – Calheta, Ponta do Sol",
            paragraphs: ["Najwięcej słońca i blisko do szlaków w zachodniej części wyspy."],
          },
          {
            heading: "Północ – Santana, Porto Moniz",
            paragraphs: ["Spokojniej i zieleniej, ale częściej pochmurno. Dobre na 1–2 noce."],
          },
        ],
      },
      {
        heading: "Madera – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład na 3 dni z autem, dla osób chodzących po górach."],
        cards: [
          {
            heading: "Dzień 1: Najwyższe szczyty",
            paragraphs: [
              "Wschód słońca na Pico do Arieiro, przejście na Pico Ruivo i powrót. Po południu odpoczynek w Funchal.",
            ],
          },
          {
            heading: "Dzień 2: Lewady",
            paragraphs: [
              "Levada do Caldeirão Verde albo 25 Fontes, w zależności od pogody. Wieczorem Porto Moniz i baseny naturalne.",
            ],
          },
          {
            heading: "Dzień 3: Wschód wyspy",
            paragraphs: [
              "Ponta de São Lourenço rano, zanim zrobi się gorąco. Popołudnie w Funchal: targ Mercado dos Lavradores i kolejka na Monte.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Madera – praktyczne wskazówki",
        paragraphs: [
          "Pogoda na Maderze zmienia się w ciągu godzin i różni się między stronami wyspy. Plan zawsze ma wariant: jeśli na Pico do Arieiro są chmury, zamieniam dni i jedziesz na zachód wyspy albo na lewadę na południu.",
          "Drogi są kręte i strome, ale dobrze utrzymane, a nowe tunele skracają przejazdy. Mimo to czas jazdy liczę z zapasem – 40 km potrafi zająć godzinę.",
        ],
        bullets: [
          "Na szlaki zabierz kurtkę przeciwdeszczową i czołówkę – część lewad prowadzi przez tunele.",
          "Parking przy popularnych szlakach zapełnia się rano – w planie podaję, o której najlepiej wyjechać.",
          "Wybrzeże jest skaliste; do kąpieli najlepsze są baseny naturalne w Porto Moniz i Seixal oraz plaża Calheta.",
          "Przy szlakach górskich sprawdzaj komunikaty o zamknięciach po ulewach lub pożarach.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd na Maderę orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień na Maderze dla 2 osób to ok. 6 000–13 500 zł. Składa się na to: loty z Polski 1200–3000 zł, noclegi na 7 nocy 2000–4500 zł, wynajem auta z paliwem 1000–2500 zł, jedzenie 1600–2800 zł, opłaty za szlaki, kolejki i wycieczki 200–600 zł. Najwięcej zależy od lotu: bezpośrednie połączenia z Polski są sezonowe, poza nimi lecisz z przesiadką, zwykle w Lizbonie.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy na Maderze potrzebne jest auto?",
        answer:
          "Tak, jeśli chcesz chodzić po szlakach. Autobusy dojeżdżają w wiele miejsc, ale rzadko i nie na wschód słońca.",
      },
      {
        question: "Czy za szlaki trzeba płacić?",
        answer:
          "Na części oficjalnych szlaków obowiązuje opłata i rejestracja online. Przed wysłaniem planu sprawdzam aktualne zasady i daję link.",
      },
      {
        question: "Madera czy Wyspy Kanaryjskie?",
        answer:
          "Madera to bardziej szlaki i zieleń, Kanary – więcej plaż i słońca zimą. Opisz w formularzu, co lubisz, a doradzę.",
      },
      {
        question: "Czy na Maderze są plaże?",
        answer:
          "Niewiele i głównie kamieniste. Plaża piaszczysta jest w Calhecie i na sąsiedniej wyspie Porto Santo. Jeśli plaża jest dla Ciebie najważniejsza, zaproponuję połączenie z Porto Santo albo inny kierunek.",
      },
      {
        question: "Ile kosztuje wynajem auta na Maderze?",
        answer:
          "Orientacyjnie, zależnie od terminu: małe auto to ok. 120–200 zł za dzień poza sezonem i 200–350 zł w lipcu, sierpniu i w okresie świąt. Do tego paliwo i ubezpieczenie bez udziału własnego – na krętych drogach Madery warto je wykupić.",
      },
    ],
    related: [
      {
        label: "Portugalia – plan podróży",
        href: "/kierunki/portugalia",
      },
      {
        label: "Wyspy Kanaryjskie",
        href: "/kierunki/wyspy-kanaryjskie",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Madera bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "grecja",
    path: "/kierunki/grecja",
    title: "Grecja plan podróży – wyspy i Ateny | Asystent w Podróży",
    description:
      "Grecja – plan podróży: Ateny, Cyklady, Kreta. Kiedy jechać, ile dni, które wyspy połączyć promem i szkic 3 dni. Plan PDF w 24 h, od 149 zł za wyjazd.",
    keyphrase: "Grecja plan podróży",
    keyphrases: ["Grecja co zobaczyć", "Grecja ile dni", "Grecja kiedy jechać"],
    h1: "Grecja – indywidualny plan podróży",
    lead: "Grecja to setki wysp i najczęstsze pytanie: którą wybrać. Plan podróży po Grecji zaczynam od tego, czy wolisz jedną wyspę z autem, czy kilka połączonych promami.",
    breadcrumbLabel: "Grecja",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Grecja",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-greece-santorini-oia.jpg",
      alt: "Białe domy i niebieskie kopuły kościołów w Oia na Santorini nad lazurowym morzem",
    },
    blocks: [
      {
        heading: "Kiedy jechać do Grecji",
        paragraphs: [
          "Maj, czerwiec i wrzesień to najlepszy czas: ciepłe morze, mniej ludzi i niższe ceny noclegów niż w szczycie. W lipcu i sierpniu na Cykladach często wieje silny wiatr meltemi, który potrafi odwołać promy.",
          "Październik dobrze sprawdza się na Krecie i Rodos. Zimą większość małych wysp zamiera – hotele i część połączeń promowych nie działa.",
        ],
      },
      {
        heading: "Grecja – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Ateny z Akropolem, muzeum i jednodniowym rejsem na Eginę albo wyspa z bezpośrednim lotem, na przykład Korfu.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Ateny i 1–2 wyspy Cyklad, na przykład Naxos i Paros, połączone promem. Albo tydzień na Krecie z autem.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Island hopping przez 3–4 wyspy albo cała Kreta z noclegami na zachodzie i wschodzie.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się do Grecji z Polski",
        paragraphs: [
          "W sezonie z Polski latają bezpośrednie połączenia do Aten i na wiele wysp: Kretę, Rodos, Korfu, Zakynthos, Kos. Na mniejsze wyspy dolatujesz przez Ateny albo płyniesz promem z Pireusu lub Rafiny.",
          "Bilety na promy w lipcu i sierpniu warto kupić z wyprzedzeniem, zwłaszcza z autem.",
        ],
      },
      {
        heading: "Gdzie spać w Grecji",
        cards: [
          {
            heading: "Ateny",
            paragraphs: [
              "Plaka i Koukaki – pieszo pod Akropol. Okolice Omonii są tańsze, ale mniej przyjemne wieczorem.",
            ],
          },
          {
            heading: "Santorini",
            paragraphs: [
              "Oia ma najsłynniejsze widoki i najwyższe ceny. Imerovigli jest spokojniejsze, a Kamari i Perissa mają plaże i niższe ceny.",
            ],
          },
          {
            heading: "Naxos i Paros",
            paragraphs: [
              "Tańsze od Santorini, z plażami i dobrymi połączeniami promowymi. Na Naxos nocleg w mieście Chora albo przy plaży Agios Prokopios.",
            ],
          },
        ],
      },
      {
        heading: "Grecja – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Aten we wrześniu."],
        cards: [
          {
            heading: "Dzień 1: Akropol",
            paragraphs: [
              "Wejście na Akropol na otwarcie z biletem na godzinę, Muzeum Akropolu, obiad w Place. Wieczór na wzgórzu Filopapposa.",
            ],
          },
          {
            heading: "Dzień 2: Agora i targ",
            paragraphs: [
              "Starożytna Agora, Monastiraki, targ Varvakios. Po południu Stadion Panatenajski i Ogród Narodowy.",
            ],
          },
          {
            heading: "Dzień 3: Przylądek Sounion lub Egina",
            paragraphs: [
              "Wycieczka na przylądek z zachodem słońca przy świątyni Posejdona albo rejs na wyspę Egina.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Grecja – praktyczne wskazówki",
        paragraphs: [
          "Przy wyjeździe z promami ustawiam przeprawy rano lub w południe i zostawiam dzień zapasu przed lotem powrotnym. Na trasach Cyklad w sezonie pływają szybkie katamarany i wolniejsze promy – szybsze są droższe i bardziej wrażliwe na wiatr.",
          "Na Krecie, Rodos i Korfu auto pozwala zobaczyć plaże, do których nie dojeżdża autobus. Drogi w górach są wąskie, więc czas jazdy liczę realnie, nie według nawigacji.",
        ],
        bullets: [
          "Akropol sprzedaje bilety na konkretną godzinę wejścia – latem wybieraj otwarcie, przed upałem.",
          "Na wyspach w sierpniu noclegi kończą się szybko, zwłaszcza w okolicy 15 sierpnia.",
          "Część plaż ma płatne leżaki – w planie zaznaczam, gdzie są darmowe miejsca.",
          "Woda z kranu na wielu wyspach nie nadaje się do picia.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd do Grecji orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień w Grecji dla 2 osób to ok. 5 500–13 000 zł. Składa się na to: loty z Polski 800–2500 zł, noclegi na 7 nocy 2200–5500 zł, promy, autobusy lub auto 300–1200 zł, jedzenie 1800–3200 zł, bilety do stanowisk archeologicznych i atrakcje 300–800 zł. Santorini i Mykonos w szczycie sezonu potrafią podwoić koszt noclegów; Kreta, Rodos i Peloponez są zwykle tańsze.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Które wyspy połączyć promem?",
        answer:
          "Najprostsze połączenia to Naxos–Paros, Paros–Antiparos i Santorini–Ios. Dobieram wyspy tak, żeby przeprawa trwała 1–2 godziny.",
      },
      {
        question: "Czy na Krecie potrzebne jest auto?",
        answer:
          "Tak, jeśli chcesz zobaczyć plaże na zachodzie i wąwozy. Kreta jest duża – z Chanii do Heraklionu jedzie się ok. 2 godziny.",
      },
      {
        question: "Co, jeśli prom zostanie odwołany?",
        answer:
          "W planie zostawiam zapas jednego dnia przed lotem powrotnym przy trasach z promami. Podaję też alternatywny przewoźnik lub lot.",
      },
      {
        question: "Santorini czy Naxos?",
        answer:
          "Santorini, jeśli najważniejsze są widoki i zachody słońca, a budżet jest wyższy. Naxos, jeśli chcesz plaż, dobrej kuchni i niższych cen. Często proponuję połączenie: kilka nocy na Naxos i 1–2 na Santorini.",
      },
      {
        question: "Czy Grecja nadaje się na city break?",
        answer:
          "Tak, Ateny. Na trzy dni wystarczą Akropol, muzea i jednodniowy wyjazd na przylądek Sounion lub wyspę Egina.",
      },
    ],
    related: [
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Grecja bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "chorwacja",
    path: "/kierunki/chorwacja",
    title: "Chorwacja plan podróży – trasa, ile dni | Asystent w Podróży",
    description:
      "Chorwacja – plan podróży autem lub samolotem: Istria, Split, Dubrownik, wyspy. Kiedy jechać, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 149 zł.",
    keyphrase: "Chorwacja plan podróży",
    keyphrases: ["Chorwacja co zobaczyć", "Chorwacja ile dni", "Chorwacja kiedy jechać"],
    h1: "Chorwacja – indywidualny plan podróży",
    lead: "Chorwacja to kierunek, do którego wiele osób jedzie autem, ale coraz częściej też leci. Plan podróży po Chorwacji układam wzdłuż wybrzeża, z wyspami dobranymi do rozkładu promów.",
    breadcrumbLabel: "Chorwacja",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Chorwacja",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-croatia-dubrovnik.jpg",
      alt: "Mury obronne i pomarańczowe dachy starego miasta w Dubrowniku nad Adriatykiem",
    },
    blocks: [
      {
        heading: "Kiedy jechać do Chorwacji",
        paragraphs: [
          "Najlepszy czas to czerwiec i wrzesień: ciepłe morze, mniej ludzi niż w szczycie i niższe ceny apartamentów. W lipcu i sierpniu Dubrownik, Split i Hvar są bardzo zatłoczone.",
          "Maj i październik nadają się na zwiedzanie i parki narodowe, choć morze jest chłodniejsze.",
        ],
      },
      {
        heading: "Chorwacja – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: ["Dubrownik z rejsem na wyspę Lokrum albo Split z Trogirem."],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Split jako baza, jedna wyspa (Hvar lub Brač) i park narodowy Krka albo Jeziora Plitwickie w drodze.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Istria, Plitwice, Zadar, Split, wyspy i Dubrownik – trasa z północy na południe autem.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się do Chorwacji z Polski",
        paragraphs: [
          "Autem z południa Polski to zwykle jeden długi dzień jazdy lub dwa krótsze z noclegiem po drodze. Chorwackie autostrady są płatne na bramkach, a przejazd przez Czechy, Słowację, Austrię lub Słowenię wymaga winiet – w planie podaję, które są potrzebne na Twojej trasie.",
          "W sezonie działają bezpośrednie loty z Polski do Splitu, Dubrownika i Zadaru.",
        ],
      },
      {
        heading: "Gdzie spać w Chorwacji",
        cards: [
          {
            heading: "Split",
            paragraphs: [
              "Stare miasto w Pałacu Dioklecjana jest wygodne, ale głośne. Okolice Bačvic i Meje są spokojniejsze, z plażą blisko.",
            ],
          },
          {
            heading: "Dubrownik",
            paragraphs: [
              "Stare miasto jest najdroższe. Lapad i Babin Kuk mają plaże i autobus do centrum w kilkanaście minut.",
            ],
          },
          {
            heading: "Istria",
            paragraphs: [
              "Rovinj i Poreč nad morzem, Motovun i Grožnjan w głębi lądu dla spokoju i kuchni z truflami.",
            ],
          },
        ],
      },
      {
        heading: "Chorwacja – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Splitu w czerwcu."],
        cards: [
          {
            heading: "Dzień 1: Split",
            paragraphs: [
              "Pałac Dioklecjana rano, Riva, wzgórze Marjan po południu. Kąpiel na Kašjuni, kolacja na Varošu.",
            ],
          },
          {
            heading: "Dzień 2: Wyspa",
            paragraphs: [
              "Prom lub katamaran na Hvar albo Brač. Plaża Zlatni Rat na Braču lub stare miasto i twierdza na Hvarze.",
            ],
          },
          {
            heading: "Dzień 3: Krka",
            paragraphs: [
              "Park narodowy Krka rano, gdy jest najmniej ludzi, a w drodze powrotnej Szybenik z katedrą.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Chorwacja – praktyczne wskazówki",
        paragraphs: [
          "Przy wyjeździe autem dzielę dojazd tak, żeby nie wjeżdżać w sobotnie korki przy granicy i na autostradzie A1 w szczycie sezonu. Często opłaca się wyjazd w piątek wieczorem albo w niedzielę.",
          "Na wyspach liczba miejsc na promach z autem jest ograniczona. Jeśli auto nie jest potrzebne na wyspie, proponuję zostawić je na lądzie i płynąć katamaranem.",
        ],
        bullets: [
          "Na stare miasto w Dubrowniku najlepiej wejść rano lub po 18:00, gdy statki wycieczkowe odpływają.",
          "Plaże w Chorwacji są głównie kamieniste – warto zabrać buty do wody.",
          "W wielu apartamentach płatność za taksę turystyczną odbywa się na miejscu.",
          "Parki narodowe Krka i Plitwice zwiedzaj rano – po południu jest najwięcej ludzi.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd do Chorwacji orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień w Chorwacji dla 2 osób to ok. 5 300–12 500 zł. Składa się na to: loty z Polski 800–2200 zł, noclegi na 7 nocy 2200–5500 zł, promy i transport lokalny 300–900 zł, jedzenie 1800–3200 zł, parki narodowe i atrakcje 200–700 zł. Jeśli jedziesz autem z Polski, zamiast lotów licz paliwo, winiety i opłaty za autostrady – zwykle ok. 1000–1600 zł w obie strony.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy bilety na Jeziora Plitwickie trzeba kupić wcześniej?",
        answer:
          "W sezonie tak. Bilety są na konkretną godzinę wejścia i w lipcu oraz sierpniu kończą się z wyprzedzeniem.",
      },
      {
        question: "Auto czy samolot do Chorwacji?",
        answer:
          "Auto opłaca się przy 3–4 osobach i dłuższym pobycie. Na tydzień w Dubrowniku czy Splicie samolot oszczędza dwa dni drogi.",
      },
      {
        question: "Jak rezerwować promy na wyspy?",
        answer:
          "Przez strony przewoźników. W sezonie z autem warto kupić bilet kilka dni wcześniej. Podaję linki do rozkładów.",
      },
      {
        question: "Ile dni na Chorwację autem?",
        answer:
          "Przy dojeździe z Polski minimum 9–10 dni, żeby dwa dni drogi nie zjadły połowy urlopu. Przy krótszym wyjeździe lepszy jest samolot do Splitu lub Dubrownika.",
      },
      {
        question: "Gdzie w Chorwacji są piaszczyste plaże?",
        answer:
          "Niewiele – między innymi na wyspie Rab i w okolicy Ninu. Większość plaż jest żwirowa lub kamienista, a woda bardzo przejrzysta.",
      },
    ],
    related: [
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Chorwacja bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "wyspy-kanaryjskie",
    path: "/kierunki/wyspy-kanaryjskie",
    title: "Wyspy Kanaryjskie plan podróży | Asystent w Podróży",
    description:
      "Wyspy Kanaryjskie – plan podróży: Teneryfa, Gran Canaria, Lanzarote, Fuerteventura. Kiedy jechać, ile dni, gdzie spać. Plan PDF w 24 h, od 149 zł.",
    keyphrase: "Wyspy Kanaryjskie plan podróży",
    keyphrases: [
      "Wyspy Kanaryjskie co zobaczyć",
      "Wyspy Kanaryjskie ile dni",
      "Wyspy Kanaryjskie kiedy jechać",
    ],
    h1: "Wyspy Kanaryjskie – indywidualny plan podróży",
    lead: "Wyspy Kanaryjskie to najczęstszy kierunek na słońce zimą. Każda wyspa jest inna, więc plan podróży na Kanary zaczynam od wyboru wyspy, a dopiero potem od wyboru hotelu.",
    breadcrumbLabel: "Wyspy Kanaryjskie",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Wyspy Kanaryjskie",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-spain-tenerife-teide.jpg",
      alt: "Ośnieżony szczyt wulkanu Teide wśród chmur nad wulkanicznym krajobrazem Teneryfy",
    },
    blocks: [
      {
        heading: "Kiedy jechać na Wyspy Kanaryjskie",
        paragraphs: [
          "Na Kanarach jest ciepło przez cały rok: zimą zwykle 20–24 °C w dzień, latem 25–30 °C. Woda jest chłodna, ok. 19 °C zimą i 22–23 °C pod koniec lata.",
          "Zima i święta to najpopularniejszy i najdroższy okres. Na wiosnę i jesień łatwiej o dobre ceny i dostępność.",
        ],
      },
      {
        heading: "Wyspy Kanaryjskie – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Teneryfa: Teide, Masca i wybrzeże Los Gigantes. Krótki pobyt dobrze łączy się z bezpośrednim lotem.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Jedna wyspa z autem na kilka dni: Teneryfa, Gran Canaria albo Lanzarote.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Dwie wyspy połączone promem: Teneryfa i La Gomera albo Lanzarote i Fuerteventura.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się na Wyspy Kanaryjskie z Polski",
        paragraphs: [
          "Z kilku polskich lotnisk latają bezpośrednie połączenia na Teneryfę, Gran Canarię, Lanzarote i Fuerteventurę, najwięcej w sezonie zimowym. Lot trwa ok. 5–6 godzin.",
          "Między wyspami pływają promy i latają krótkie samoloty lokalnych linii.",
        ],
      },
      {
        heading: "Gdzie spać na Wyspach Kanaryjskich",
        cards: [
          {
            heading: "Teneryfa",
            paragraphs: [
              "Południe (Costa Adeje, Los Cristianos) ma najwięcej słońca i hoteli. Północ (Puerto de la Cruz) jest zieleńsza, chłodniejsza i bardziej hiszpańska.",
            ],
          },
          {
            heading: "Gran Canaria",
            paragraphs: [
              "Południe przy Maspalomas na plażę, Las Palmas na miasto i plażę Las Canteras.",
            ],
          },
          {
            heading: "Lanzarote",
            paragraphs: [
              "Playa Blanca i Puerto del Carmen to wygodne bazy. Na mniejsze tłumy – Costa Teguise albo północ wyspy.",
            ],
          },
        ],
      },
      {
        heading: "Wyspy Kanaryjskie – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Teneryfy z autem."],
        cards: [
          {
            heading: "Dzień 1: Teide",
            paragraphs: [
              "Kolejka linowa na Teide rano, punkt widokowy Roques de García. Na szczyt potrzebne jest bezpłatne pozwolenie rezerwowane z wyprzedzeniem.",
            ],
          },
          {
            heading: "Dzień 2: Masca i Los Gigantes",
            paragraphs: [
              "Wioska Masca serpentynami, potem klify Los Gigantes i rejs z obserwacją delfinów.",
            ],
          },
          {
            heading: "Dzień 3: Północ",
            paragraphs: [
              "Las Anaga i szlak przez las wawrzynowy, La Laguna i kolacja w Puerto de la Cruz.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Wyspy Kanaryjskie – praktyczne wskazówki",
        paragraphs: [
          "Na każdej wyspie pogoda różni się między północą a południem. Na Teneryfie północ bywa pochmurna, gdy na południu świeci słońce, a w okolicy Teide jest o kilkanaście stopni chłodniej niż na plaży.",
          "Przy dwóch wyspach w jednym wyjeździe sprawdzam, czy da się przylecieć na jedną, a wrócić z drugiej. To często oszczędza powrót promem ostatniego dnia.",
        ],
        bullets: [
          "Na szczyt Teide potrzebne jest bezpłatne pozwolenie, które rezerwuje się z wyprzedzeniem.",
          "Na Lanzarote i Fuerteventurze wieje mocniej – plaże wybieram pod kierunek wiatru.",
          "Ocean bywa wzburzony; kąpiel tylko na plażach z ratownikiem.",
          "W szczycie zimowym (święta, ferie) najlepsze hotele rodzinne rezerwuje się kilka miesięcy wcześniej.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd na Wyspy Kanaryjskie orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień na Wyspach Kanaryjskich dla 2 osób to ok. 6 000–13 000 zł. Składa się na to: loty z Polski 1000–3000 zł, noclegi na 7 nocy 2200–5000 zł, wynajem auta z paliwem 700–1500 zł, jedzenie 1600–2800 zł, atrakcje (np. kolejka na Teide) 300–800 zł. Najdrożej jest w ferie zimowe, święta i Wielkanoc, kiedy na Kanary leci najwięcej osób z Polski.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Którą wyspę wybrać?",
        answer:
          "Teneryfa – najwięcej do zobaczenia. Lanzarote – krajobrazy wulkaniczne i spokój. Fuerteventura – plaże i wiatr. Gran Canaria – różnorodność i dobre miasto. Opisz w formularzu, czego szukasz.",
      },
      {
        question: "Czy na Kanarach potrzebne jest auto?",
        answer:
          "Na zwiedzanie tak. Do hotelu z basenem i plażą obok wystarczy transfer z lotniska.",
      },
      {
        question: "Czy zimą da się kąpać w oceanie?",
        answer: "Tak, ale woda ma ok. 19 °C. Wiele hoteli ma podgrzewane baseny.",
      },
      {
        question: "Czy Wyspy Kanaryjskie nadają się na święta?",
        answer:
          "Tak, to jeden z najpopularniejszych kierunków na Boże Narodzenie i Nowy Rok. Loty i hotele w tym czasie warto rezerwować kilka miesięcy wcześniej.",
      },
      {
        question: "Czy z dziećmi lepsza jest Teneryfa czy Gran Canaria?",
        answer:
          "Obie się sprawdzają. Na Teneryfie jest więcej atrakcji dla dzieci, na Gran Canarii – długie piaszczyste plaże przy Maspalomas.",
      },
    ],
    related: [
      {
        label: "Madera – plan podróży",
        href: "/kierunki/madera",
      },
      {
        label: "Podróż z dziećmi",
        href: "/rodzaje/podroz-z-dziecmi",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Wyspy Kanaryjskie bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "islandia",
    path: "/kierunki/islandia",
    title: "Islandia plan podróży – trasa, ile dni | Asystent w Podróży",
    description:
      "Islandia – plan podróży: Złoty Krąg, południowe wybrzeże, Ring Road. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 149 zł.",
    keyphrase: "Islandia plan podróży",
    keyphrases: ["Islandia co zobaczyć", "Islandia ile dni", "Islandia kiedy jechać"],
    h1: "Islandia – indywidualny plan podróży",
    lead: "Islandia to wyjazd, który zależy od pogody i długości dnia bardziej niż jakikolwiek inny. Plan podróży po Islandii układam z zapasem na wiatr i zamknięte drogi oraz z noclegami zarezerwowanymi z wyprzedzeniem.",
    breadcrumbLabel: "Islandia",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Islandia",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-iceland-skogafoss.jpg",
      alt: "Wodospad Skógafoss spadający z zielonego klifu na południu Islandii",
    },
    blocks: [
      {
        heading: "Kiedy jechać na Islandię",
        paragraphs: [
          "Czerwiec–sierpień to długie dni i otwarte drogi, także górskie drogi F, które otwierają się zwykle od końca czerwca. To też najdroższy okres.",
          "Wrzesień–marzec to szansa na zorzę polarną, ale krótkie dni i ryzyko zamkniętych dróg. Zimą w grudniu jasno jest tylko przez 4–5 godzin.",
        ],
      },
      {
        heading: "Islandia – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Reykjavik, Złoty Krąg i południowe wybrzeże do Vík. Przy krótkim pobycie zostaję przy jednej bazie.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Południowe wybrzeże aż do laguny lodowcowej Jökulsárlón i półwysep Snæfellsnes.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Cała Ring Road dookoła wyspy (ok. 1300 km) z noclegami w 6–8 miejscach i fiordami wschodnimi.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się na Islandię z Polski",
        paragraphs: [
          "Na lotnisko Keflavík latają bezpośrednie połączenia z kilku polskich miast. Lot trwa ok. 4 godzin. Z Keflavík do Reykjaviku jedzie się ok. 45 minut.",
        ],
      },
      {
        heading: "Gdzie spać na Islandii",
        cards: [
          {
            heading: "Reykjavik",
            paragraphs: [
              "Centrum przy Laugavegur i Hallgrímskirkja – pieszo do restauracji. Parking w centrum jest płatny.",
            ],
          },
          {
            heading: "Południe",
            paragraphs: [
              "Hella, Vík i okolice Kirkjubæjarklaustur jako bazy na wybrzeże. W sezonie noclegi kończą się z wyprzedzeniem.",
            ],
          },
          {
            heading: "Północ",
            paragraphs: ["Akureyri i okolice jeziora Mývatn."],
          },
        ],
      },
      {
        heading: "Islandia – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład na 3 dni latem, z autem."],
        cards: [
          {
            heading: "Dzień 1: Złoty Krąg",
            paragraphs: [
              "Park Narodowy Þingvellir, gejzer Strokkur, wodospad Gullfoss. Nocleg w okolicy Selfoss lub Hella.",
            ],
          },
          {
            heading: "Dzień 2: Południowe wybrzeże",
            paragraphs: ["Seljalandsfoss, Skógafoss, plaża Reynisfjara (z daleka od fal), Vík."],
          },
          {
            heading: "Dzień 3: Powrót i laguna",
            paragraphs: [
              "Powrót do Reykjaviku, po drodze kąpiel w gorących źródłach. Wieczór w centrum stolicy.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Islandia – praktyczne wskazówki",
        paragraphs: [
          "Islandia jest droga, a noclegi poza Reykjavikiem są nieliczne. Przy trasie dookoła wyspy rezerwuję noclegi od razu po potwierdzeniu planu, bo w sezonie w wielu miejscach jest tylko kilka guesthouse’ów.",
          "Pogoda zmienia plan częściej niż gdziekolwiek indziej. Dlatego przy każdym dniu podaję wariant na silny wiatr lub deszcz i zostawiam jeden dzień zapasu przed lotem.",
        ],
        bullets: [
          "Na plaży Reynisfjara trzymaj się z dala od wody – zdarzają się niebezpieczne fale.",
          "Stacje benzynowe na wschodzie i północy bywają odległe – tankuj przy każdej okazji.",
          "Gorące źródła i baseny są w każdym miasteczku i są dużo tańsze niż znane laguny.",
          "Przy wejściu do basenu obowiązuje prysznic bez stroju.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd na Islandię orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień na Islandii dla 2 osób to ok. 12 000–26 000 zł. Składa się na to: loty z Polski 1000–2500 zł, noclegi na 7 nocy 4500–10 000 zł, wynajem auta z paliwem 3300–7200 zł, jedzenie 2500–4500 zł, baseny geotermalne, rejsy i wycieczki z przewodnikiem 600–1500 zł. Islandia należy do najdroższych kierunków w Europie; oszczędzasz, gotując część posiłków i rezerwując noclegi z dużym wyprzedzeniem.",
          "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy na Islandii potrzebne jest auto 4x4?",
        answer:
          "Latem na drogę nr 1 wystarczy zwykłe auto. Na drogi F i zimą potrzebne jest 4x4. Przy wypożyczeniu warto mieć ubezpieczenie od uszkodzeń żwirem.",
      },
      {
        question: "Gdzie sprawdzić warunki na drogach?",
        answer:
          "Na oficjalnych stronach z warunkami drogowymi i pogodowymi – w planie podaję linki i zaznaczam odcinki, które warto sprawdzić rano.",
      },
      {
        question: "Kiedy można zobaczyć zorzę?",
        answer:
          "Od września do marca, przy bezchmurnym niebie i z dala od świateł miasta. Nie da się jej zagwarantować.",
      },
      {
        question: "Czy Islandia jest droga?",
        answer:
          "Tak, ceny noclegów, jedzenia i wynajmu auta są wysokie. Budżet obniżają noclegi z kuchnią, zakupy w supermarketach i kąpiele w lokalnych basenach zamiast znanych lagun.",
      },
      {
        question: "Ile dni na Islandię zimą?",
        answer:
          "5–7 dni z bazą w Reykjaviku lub na południu. Zimą nie planuję Ring Road – krótkie dni i pogoda utrudniają jazdę.",
      },
      {
        question: "Czy na Islandię można polecieć na weekend?",
        answer:
          "Tak, ale zobaczysz tylko Reykjavik i Złoty Krąg. Na południowe wybrzeże potrzebny jest dodatkowy dzień.",
      },
    ],
    related: [
      {
        label: "Roadtrip – plan trasy",
        href: "/rodzaje/roadtrip",
      },
      {
        label: "Plan podróży na 2 tygodnie",
        href: "/pakiety/2-tygodnie",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Islandia bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "japonia",
    path: "/kierunki/japonia",
    title: "Japonia plan podróży – trasa, ile dni | Asystent w Podróży",
    description:
      "Japonia – plan podróży: Tokio, Kioto, Osaka, Hiroszima. Kiedy jechać, ile dni, gdzie spać, czy JR Pass się opłaca. Plan PDF w 24 h, od 349 zł.",
    keyphrase: "Japonia plan podróży",
    keyphrases: ["Japonia co zobaczyć", "Japonia ile dni", "Japonia kiedy jechać"],
    h1: "Japonia – indywidualny plan podróży",
    lead: "Japonia ma świetną kolej, ale też dużo decyzji do podjęcia: które miasta, w jakiej kolejności i czy bilet kolejowy się opłaca. Plan podróży po Japonii układam tak, żeby zmieniać hotel jak najrzadziej.",
    breadcrumbLabel: "Japonia",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Japonia",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-japan-kyoto-fushimi-inari.jpg",
      alt: "Rząd pomarańczowych bram torii z czarnymi napisami w świątyni Fushimi Inari w Kioto",
    },
    blocks: [
      {
        heading: "Kiedy jechać do Japonii",
        paragraphs: [
          "Wiosna (koniec marca–początek kwietnia, kwitnienie wiśni) i jesień (październik–listopad, kolorowe liście) to najpiękniejsze i najbardziej oblegane okresy. Noclegi w Kioto na sezon sakury warto rezerwować kilka miesięcy wcześniej.",
          "Unikaj Złotego Tygodnia na przełomie kwietnia i maja – podróżuje wtedy cała Japonia. Czerwiec to pora deszczowa, a lipiec i sierpień są gorące i wilgotne.",
        ],
      },
      {
        heading: "Japonia – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Tokio: jedna dzielnica dziennie, bez wyjazdów poza miasto. Trzy dni to minimum, gdy Japonia jest przystankiem w dłuższej podróży.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Tokio i Kioto z jednym dniem w Narze lub Osace. Shinkansen między Tokio a Kioto jedzie ok. 2 godziny 15 minut.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Tokio, Hakone lub Nikko, Kioto, Nara, Osaka, Hiroszima i Miyajima. Możliwy też przystanek w Kanazawie.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się do Japonii z Polski",
        paragraphs: [
          "LOT lata bezpośrednio z Warszawy do Tokio. Pozostałe opcje to loty z przesiadką, na przykład w Europie Zachodniej lub na Bliskim Wschodzie.",
          "Polacy mogą wjechać do Japonii turystycznie bez wizy na pobyt do 90 dni. Aktualne zasady warto sprawdzić przed wyjazdem na gov.pl.",
        ],
      },
      {
        heading: "Gdzie spać w Japonii",
        cards: [
          {
            heading: "Tokio",
            paragraphs: [
              "Shinjuku i Shibuya mają najwięcej połączeń, Ueno i Asakusa są tańsze i bliżej lotniska Narita.",
            ],
          },
          {
            heading: "Kioto",
            paragraphs: [
              "Okolice dworca są wygodne przy wyjazdach na jeden dzień. Gion i Higashiyama – pieszo do świątyń.",
            ],
          },
          {
            heading: "Osaka",
            paragraphs: ["Namba i Shinsaibashi przy jedzeniu i życiu nocnym, Umeda przy dworcu."],
          },
        ],
      },
      {
        heading: "Japonia – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Tokio, pierwsza wizyta."],
        cards: [
          {
            heading: "Dzień 1: Tradycyjne Tokio",
            paragraphs: [
              "Świątynia Sensō-ji w Asakusie rano, park Ueno, wieczorem widok z Tokyo Skytree lub Shibuya Sky.",
            ],
          },
          {
            heading: "Dzień 2: Nowoczesne Tokio",
            paragraphs: [
              "Świątynia Meiji, Harajuku, skrzyżowanie Shibuya. Wieczór w Shinjuku i zaułkach Omoide Yokocho.",
            ],
          },
          {
            heading: "Dzień 3: Ogrody i targ",
            paragraphs: ["Targ Tsukiji, ogrody Hamarikyu, Ginza. Po południu teamLab lub Odaiba."],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Japonia – praktyczne wskazówki",
        paragraphs: [
          "Japonia jest bezpieczna i dobrze zorganizowana, ale ma swoje zasady. W plan wpisuję godziny zamknięcia świątyń (zwykle ok. 16:30–17:00), dni zamknięcia muzeów i godziny, kiedy w pociągach podmiejskich jest najtłoczniej.",
          "Do Kioto i Tokio warto przyjechać z lekkim bagażem albo wysłać walizkę usługą przewozu bagażu między hotelami. W Shinkansenach na duże walizki trzeba rezerwować specjalne miejsca.",
        ],
        bullets: [
          "Wiele świątyń i ogrodów zamyka się wcześnie – zwiedzanie zaczynaj rano.",
          "Na ulicy rzadko są kosze na śmieci – zabierz woreczek.",
          "W niektórych restauracjach zamawiasz w automacie przy wejściu.",
          "Napiwki nie są w zwyczaju.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd do Japonii orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień w Japonii dla 2 osób to ok. 11 000–24 000 zł. Składa się na to: loty z Polski 4000–8000 zł, noclegi na 7 nocy 3500–8000 zł, pociągi i komunikacja miejska 1000–3000 zł, jedzenie 2000–3500 zł, bilety do świątyń, muzeów i atrakcje 400–1200 zł. Najdrożej jest w sezonie kwitnienia wiśni (koniec marca – początek kwietnia), w Złotym Tygodniu na przełomie kwietnia i maja oraz w sierpniu.",
          "Plan na 9–14 dni kosztuje od 349 zł (Lot + nocleg) do 990 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. Przy podróży poślubnej – od 449 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy JR Pass się opłaca?",
        answer:
          "Po podwyżce cen w 2023 roku często nie. Opłaca się przy długich przejazdach, na przykład Tokio–Hiroszima–Tokio w kilka dni. Liczę to dla Twojej trasy i podaję wynik w planie.",
      },
      {
        question: "Czy w Japonii potrzebna jest gotówka?",
        answer:
          "Coraz rzadziej, ale w małych restauracjach i świątyniach nadal tak. Do komunikacji wygodna jest karta Suica lub Pasmo w telefonie.",
      },
      {
        question: "Ile kosztuje nocleg w Tokio?",
        answer:
          "Orientacyjnie, zależnie od terminu: pokój dwuosobowy w hotelu trzygwiazdkowym to ok. 350–800 zł za noc. Pokoje w Tokio są małe, a w sezonie kwitnienia wiśni i w Złotym Tygodniu ceny wyraźnie rosną.",
      },
      {
        question: "Ile dni na Japonię na pierwszy raz?",
        answer:
          "10–14 dni. Tydzień wystarczy na Tokio i Kioto, ale przy dłuższym locie lepiej dodać Hakone, Narę lub Hiroszimę.",
      },
      {
        question: "Czy w Japonii trudno się porozumieć?",
        answer:
          "W dużych miastach napisy na dworcach są także po angielsku. W małych restauracjach pomagają tłumacz w telefonie i menu ze zdjęciami.",
      },
    ],
    related: [
      {
        label: "Plan podróży na 2 tygodnie",
        href: "/pakiety/2-tygodnie",
      },
      {
        label: "Podróż poślubna",
        href: "/podroz-poslubna",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Japonia bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "tajlandia",
    path: "/kierunki/tajlandia",
    title: "Tajlandia plan podróży – kiedy jechać | Asystent w Podróży",
    description:
      "Tajlandia – plan podróży: Bangkok, Chiang Mai, wyspy Andamanu i Zatoki. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 349 zł.",
    keyphrase: "Tajlandia plan podróży",
    keyphrases: ["Tajlandia co zobaczyć", "Tajlandia ile dni", "Tajlandia kiedy jechać"],
    h1: "Tajlandia – indywidualny plan podróży",
    lead: "Tajlandia ma dwa wybrzeża z różnymi porami deszczowymi, więc plan podróży po Tajlandii zaczynam od miesiąca wyjazdu. Od niego zależy, czy jedziesz na Phuket i Krabi, czy na Koh Samui.",
    breadcrumbLabel: "Tajlandia",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Tajlandia",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-thailand-krabi-railay.jpg",
      alt: "Łódź long-tail na turkusowej wodzie u stóp wapiennej skały przy plaży Railay w Krabi",
    },
    blocks: [
      {
        heading: "Kiedy jechać do Tajlandii",
        paragraphs: [
          "Od listopada do lutego jest najsuchiej i najchłodniej w większości kraju. Marzec–maj to upał, a od czerwca do października pora deszczowa, zwykle z krótkimi, intensywnymi opadami.",
          "Wybrzeże Andamanu (Phuket, Krabi, Koh Lanta) najlepiej odwiedzać od listopada do kwietnia. Zatoka Tajlandzka (Koh Samui, Koh Phangan) ma najwięcej deszczu w październiku–grudniu, za to latem bywa tam dobrze.",
        ],
      },
      {
        heading: "Tajlandia – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Bangkok: świątynie, rzeka i targi. Jako przystanek przed wyspami albo po nich.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Bangkok i jedna wyspa albo Bangkok i Chiang Mai. Przy tygodniu lepiej nie łączyć gór i morza.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Bangkok, Chiang Mai, a potem 5–6 dni na wyspach – z krajowymi lotami między regionami.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się do Tajlandii z Polski",
        paragraphs: [
          "Do Bangkoku i na Phuket lecisz z przesiadką, najczęściej na Bliskim Wschodzie lub w Azji. W sezonie zimowym zdarzają się też bezpośrednie loty czarterowe z Polski.",
          "Zasady wjazdu dla Polaków zmieniały się w ostatnich latach – aktualne informacje sprawdź przed wyjazdem na gov.pl.",
        ],
      },
      {
        heading: "Gdzie spać w Tajlandii",
        cards: [
          {
            heading: "Bangkok",
            paragraphs: [
              "Okolice linii BTS i MRT przy Sukhumvit oraz nad rzeką. Stare miasto przy Khao San jest tanie, ale daleko od metra.",
            ],
          },
          {
            heading: "Chiang Mai",
            paragraphs: ["Stare miasto w obrębie fosy – pieszo do świątyń i targów."],
          },
          {
            heading: "Wyspy Andamanu",
            paragraphs: [
              "Krabi (Ao Nang, Railay) przy wycieczkach na wyspy, Koh Lanta na spokój, Phuket – wybieraj plażę, nie miasto.",
            ],
          },
        ],
      },
      {
        heading: "Tajlandia – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla Bangkoku, pierwsza wizyta."],
        cards: [
          {
            heading: "Dzień 1: Stare miasto",
            paragraphs: [
              "Wielki Pałac i Wat Pho rano (zakryte ramiona i kolana), prom na drugą stronę rzeki do Wat Arun.",
            ],
          },
          {
            heading: "Dzień 2: Targi i kanały",
            paragraphs: [
              "Targ Chatuchak (weekend) albo rejs po kanałach Thonburi. Wieczór w Chinatown przy Yaowarat.",
            ],
          },
          {
            heading: "Dzień 3: Nowoczesny Bangkok",
            paragraphs: ["Dom Jima Thompsona, park Lumphini, wieczorem rooftop przy Sukhumvit."],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Tajlandia – praktyczne wskazówki",
        paragraphs: [
          "Przy łączeniu Bangkoku z wyspami najwięcej czasu zabierają przejazdy: lot krajowy, transfer do portu i łódź. Dlatego dzień przejazdu planuję bez zwiedzania i z rezerwą na opóźnienia promów.",
          "Na wyspach Andamanu najpiękniejsze miejsca, jak Maya Bay czy Koh Phi Phi, odwiedza się łodzią. Proponuję wycieczki wcześnie rano albo rejs prywatną łodzią long-tail, gdy jest Was czworo.",
        ],
        bullets: [
          "W świątyniach obowiązuje strój zakrywający ramiona i kolana.",
          "Maya Bay bywa zamykana sezonowo dla regeneracji przyrody – sprawdzam to przed wysłaniem planu.",
          "Na skuterze tylko z kaskiem i ubezpieczeniem, które to obejmuje.",
          "Pij wodę butelkowaną i uważaj na lód w małych budkach.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd do Tajlandii orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień w Tajlandii dla 2 osób to ok. 7 500–17 000 zł. Składa się na to: loty z Polski 4000–7000 zł, noclegi na 7 nocy 1500–4500 zł, promy, loty krajowe i transport lokalny 600–1800 zł, jedzenie 1000–2500 zł, wycieczki i atrakcje 300–1000 zł. Na miejscu jest tanio, więc o koszcie decyduje głównie lot – przy wyjeździe na 2 tygodnie koszt na dzień wyraźnie spada.",
          "Plan na 9–14 dni kosztuje od 349 zł (Lot + nocleg) do 990 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. Przy podróży poślubnej – od 449 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Na które wyspy jechać w styczniu?",
        answer:
          "Na wybrzeże Andamanu: Krabi, Koh Lanta, Phuket, Koh Phi Phi. Pogoda jest wtedy najbardziej stabilna.",
      },
      {
        question: "Jak poruszać się między regionami?",
        answer:
          "Krajowymi liniami lotniczymi, nocnym pociągiem z Bangkoku do Chiang Mai lub łodziami i promami między wyspami.",
      },
      {
        question: "Czy Tajlandia nadaje się dla dzieci?",
        answer:
          "Tak, zwłaszcza spokojne wyspy jak Koh Lanta. W planie uwzględniam czas przejazdów i upał w środku dnia.",
      },
      {
        question: "Czy Tajlandia jest tania?",
        answer:
          "Noclegi, jedzenie i transport lokalny są tanie w porównaniu z Europą. Najdroższy jest lot. W planie podaję koszt całości, żeby łatwo porównać z innymi kierunkami.",
      },
      {
        question: "Ile dni na Tajlandię?",
        answer:
          "Minimum 10 dni przy połączeniu Bangkoku z wyspami. Z Chiang Mai na północy – 14 dni.",
      },
    ],
    related: [
      {
        label: "Bali – plan podróży",
        href: "/kierunki/bali",
      },
      {
        label: "Podróż solo",
        href: "/rodzaje/podroz-solo",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Tajlandia bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "bali",
    path: "/kierunki/bali",
    title: "Bali plan podróży – kiedy jechać | Asystent w Podróży",
    description:
      "Bali – plan podróży: Ubud, Uluwatu, Nusa Penida, Gili. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni. Plan PDF z linkami w 24 h, od 349 zł.",
    keyphrase: "Bali plan podróży",
    keyphrases: ["Bali co zobaczyć", "Bali ile dni", "Bali kiedy jechać"],
    h1: "Bali – indywidualny plan podróży",
    lead: "Bali jest małe na mapie, ale przejazdy przez korki trwają długo. Plan podróży na Bali układam z 2–3 bazami noclegowymi, żeby nie spędzać pół dnia w samochodzie.",
    breadcrumbLabel: "Bali",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Bali",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-indonesia-bali-tegallalang.jpg",
      alt: "Zielone tarasy ryżowe Tegallalang wśród palm koło Ubud na Bali",
    },
    blocks: [
      {
        heading: "Kiedy jechać na Bali",
        paragraphs: [
          "Pora sucha trwa mniej więcej od kwietnia do października i to najlepszy czas na wyjazd. Lipiec i sierpień są najbardziej oblegane.",
          "Od listopada do marca jest pora deszczowa: ulewy zwykle po południu, wyższa wilgotność, ale też niższe ceny i mniej ludzi.",
        ],
      },
      {
        heading: "Bali – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Ubud z tarasami ryżowymi, świątyniami i wodospadem. Trzy dni to minimum przy przystanku w dłuższej podróży.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: [
              "Ubud i wybrzeże: Uluwatu, Sanur lub Seminyak. Jeden dzień na Nusa Penida.",
            ],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Ubud, Sidemen lub północ wyspy, Nusa Penida, Gili lub Lombok i kilka dni na plaży.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się na Bali z Polski",
        paragraphs: [
          "Na Bali lecisz z przesiadką, najczęściej w Dosze, Dubaju, Stambule lub Singapurze. Podróż trwa zwykle 18–24 godziny.",
          "Przy wjeździe Polacy kupują wizę po przylocie lub elektronicznie, a od 2024 roku obowiązuje też opłata turystyczna dla odwiedzających Bali. Aktualne zasady sprawdź na gov.pl.",
        ],
      },
      {
        heading: "Gdzie spać na Bali",
        cards: [
          {
            heading: "Ubud",
            paragraphs: [
              "Zieleń, kultura i joga. Nocleg poza samym centrum daje widok na pola ryżowe, ale wymaga skutera lub kierowcy.",
            ],
          },
          {
            heading: "Uluwatu",
            paragraphs: [
              "Klify, surfing i zachody słońca. Dobre na koniec wyjazdu, blisko lotniska.",
            ],
          },
          {
            heading: "Sanur",
            paragraphs: [
              "Spokojne morze i promenada – najlepsza baza dla rodzin i na łódź na Nusa Penida.",
            ],
          },
          {
            heading: "Seminyak i Canggu",
            paragraphs: ["Kawiarnie, beach cluby, życie nocne. Duży ruch uliczny."],
          },
        ],
      },
      {
        heading: "Bali – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład dla okolic Ubud."],
        cards: [
          {
            heading: "Dzień 1: Ubud",
            paragraphs: [
              "Tarasy ryżowe Tegallalang o 7:00, przed tłumami. Świątynia Tirta Empul, popołudnie w centrum i Las Małp.",
            ],
          },
          {
            heading: "Dzień 2: Wschód wyspy",
            paragraphs: [
              "Świątynia Lempuyang (wcześnie rano, kolejki do zdjęć), pałac wodny Tirta Gangga, dolina Sidemen.",
            ],
          },
          {
            heading: "Dzień 3: Wodospady",
            paragraphs: [
              "Tegenungan lub Tibumana, warsztaty gotowania, wieczorem przedstawienie tańca kecak.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Bali – praktyczne wskazówki",
        paragraphs: [
          "Na Bali odległości liczy się w czasie, nie w kilometrach. Przejazd z Ubud do Uluwatu to ok. 50 km, ale w korkach potrafi trwać 2 godziny. Dlatego dzielę wyspę na strefy i nie planuję dojazdów tam i z powrotem w jeden dzień.",
          "W marcu obchodzony jest Nyepi, balijski Dzień Ciszy. Przez całą dobę lotnisko jest zamknięte, a turyści nie mogą wychodzić z hotelu. Jeśli Twój termin na niego trafia, uwzględniam to w planie.",
        ],
        bullets: [
          "Do świątyń wchodzisz w sarongu – zwykle można go wypożyczyć przy wejściu.",
          "Na Nusa Penida drogi są w złym stanie; lepiej wynająć kierowcę niż skuter.",
          "Przy wodospadach i klifach zwracaj uwagę na tabliczki ostrzegawcze.",
          "Pij wodę butelkowaną, także do mycia zębów.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd na Bali orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień na Bali dla 2 osób to ok. 8 500–19 000 zł. Składa się na to: loty z Polski 5000–9000 zł, noclegi na 7 nocy 1500–5000 zł, kierowca lub skuter 500–1500 zł, jedzenie 1000–2500 zł, opłata turystyczna, świątynie i wycieczki 400–1200 zł. Przy tak długim locie tydzień to minimum – na 10–14 dni koszt lotu rozkłada się na więcej dni.",
          "Plan na 9–14 dni kosztuje od 349 zł (Lot + nocleg) do 990 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. Przy podróży poślubnej – od 449 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Jak poruszać się po Bali?",
        answer:
          "Najwygodniej z kierowcą wynajętym na dzień lub przez aplikację. Skuter tylko z międzynarodowym prawem jazdy na motocykl i ubezpieczeniem.",
      },
      {
        question: "Czy Nusa Penida da się zobaczyć w jeden dzień?",
        answer:
          "Tak, ale to długi dzień z dużą ilością jazdy po złych drogach. Przy dłuższym wyjeździe proponuję tam 1–2 noclegi.",
      },
      {
        question: "Bali czy Tajlandia?",
        answer:
          "Bali to bardziej kultura, pola ryżowe i jedna wyspa z wycieczkami. Tajlandia – więcej plaż i łatwiejsze przejazdy między regionami.",
      },
      {
        question: "Czy Bali nadaje się dla rodzin z dziećmi?",
        answer:
          "Tak. Najlepsze bazy dla rodzin to Sanur i Nusa Dua – spokojne morze i krótsze przejazdy. Ubud zostawiam na 2–3 noce.",
      },
      {
        question: "Ile dni na Bali?",
        answer:
          "Minimum 10 dni, bo sama podróż zajmuje prawie dobę w każdą stronę. Z wyspami Gili lub Nusa Penida – 14 dni.",
      },
    ],
    related: [
      {
        label: "Podróż poślubna",
        href: "/podroz-poslubna",
      },
      {
        label: "Tajlandia – plan podróży",
        href: "/kierunki/tajlandia",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Bali bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "malediwy",
    path: "/kierunki/malediwy",
    title: "Malediwy plan podróży – kiedy jechać | Asystent w Podróży",
    description:
      "Malediwy – plan podróży: kiedy jechać, resort czy lokalna wyspa, transfer wodnosamolotem, ile dni. Plan PDF z linkami w 24 h, od 349 zł za wyjazd.",
    keyphrase: "Malediwy plan podróży",
    keyphrases: ["Malediwy co zobaczyć", "Malediwy ile dni", "Malediwy kiedy jechać"],
    h1: "Malediwy – indywidualny plan podróży",
    lead: "Na Malediwach najważniejsze decyzje zapadają przed wyjazdem: resort czy lokalna wyspa, który atol i jak dotrzeć z lotniska. Plan podróży na Malediwy pomaga je podjąć, zanim zapłacisz za willę.",
    breadcrumbLabel: "Malediwy",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Malediwy",
      href: "/#zamow",
    },
    image: {
      src: "/img/tropical.jpg",
      alt: "Tropikalna zatoka z turkusową wodą – inspiracja na wyjazd na Malediwy",
    },
    blocks: [
      {
        heading: "Kiedy jechać na Malediwy",
        paragraphs: [
          "Od listopada do kwietnia trwa pora sucha z najspokojniejszym morzem i najwyższymi cenami, zwłaszcza w okolicy świąt i Nowego Roku.",
          "Od maja do października więcej pada i częściej wieje, ale ceny resortów są niższe. Deszcz zwykle nie trwa cały dzień.",
        ],
      },
      {
        heading: "Malediwy – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Za krótko. Sama podróż w jedną stronę zajmuje kilkanaście godzin, a transfer do resortu kolejne godziny.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: ["Minimum na jeden resort lub jedną lokalną wyspę."],
          },
          {
            heading: "14 dni",
            paragraphs: ["Dwa resorty albo połączenie Malediwów z Dubajem lub Sri Lanką."],
          },
        ],
      },
      {
        heading: "Jak dostać się na Malediwy z Polski",
        paragraphs: [
          "Na lotnisko w Male lecisz z przesiadką, najczęściej w Dubaju, Dosze lub Stambule. Zimą zdarzają się też loty czarterowe z Polski.",
          "Z lotniska do resortu płyniesz łodzią motorową, lecisz wodnosamolotem albo krajowym lotem z łodzią. Wodnosamoloty latają tylko w dzień, więc przy wieczornym przylocie potrzebny bywa nocleg w Male.",
        ],
      },
      {
        heading: "Gdzie spać na Malediwach",
        cards: [
          {
            heading: "Resort na prywatnej wyspie",
            paragraphs: [
              "Jedna wyspa, jeden hotel, zwykle pakiet wyżywienia. Najwięcej prywatności, najwyższa cena.",
            ],
          },
          {
            heading: "Lokalna wyspa z guesthouse",
            paragraphs: [
              "Tańsza opcja, na przykład Maafushi lub Dhigurah. Obowiązują lokalne zasady: alkohol niedostępny, na plaży publicznej strój zakrywający, na wydzielonej plaży turystycznej – zwykły.",
            ],
          },
          {
            heading: "Atol",
            paragraphs: [
              "Bliskie atole Male – krótki transfer łodzią. Dalsze atole, na przykład Baa lub Ari – lepsze rafy i rekiny wielorybie, ale transfer wodnosamolotem.",
            ],
          },
        ],
      },
      {
        heading: "Malediwy – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład pierwszych 3 dni w resorcie."],
        cards: [
          {
            heading: "Dzień 1: Przylot i transfer",
            paragraphs: [
              "Lot do Male, transfer do resortu, odpoczynek. Bez planów – po nocnym locie to najlepsze.",
            ],
          },
          {
            heading: "Dzień 2: Rafa",
            paragraphs: [
              "Snorkeling na rafie domowej przy przypływie, po południu rejs z obserwacją delfinów o zachodzie.",
            ],
          },
          {
            heading: "Dzień 3: Wycieczka",
            paragraphs: [
              "Wyprawa łodzią do miejsca żerowania płaszczek manta lub rekinów wielorybich (zależnie od atolu i sezonu).",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Malediwy – praktyczne wskazówki",
        paragraphs: [
          "Cena resortu to nie wszystko. Do kosztu willi dochodzą transfer, który w dalekich atolach kosztuje kilkaset dolarów od osoby, podatki i opłaty serwisowe oraz wyżywienie. W planie podaję pełną kwotę, żeby porównanie resortów było uczciwe.",
          "Na lokalnych wyspach dobrze sprawdzają się guesthouse’y z wycieczkami na sandbanki i snorkeling. To dobry wybór na pierwszy kontakt z Malediwami albo przy niższym budżecie.",
        ],
        bullets: [
          "Wodnosamoloty latają tylko w dzień – przy wieczornym przylocie potrzebny jest nocleg w Male lub na wyspie obok lotniska.",
          "Rafa domowa resortu ma ogromne znaczenie przy snorkelingu – sprawdzam ją przy każdej propozycji.",
          "Na lokalnych wyspach obowiązuje zakaz alkoholu i skromny strój poza plażą turystyczną.",
          "Zabierz krem z filtrem przyjaznym rafie.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd na Malediwy orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień na Malediwach dla 2 osób z noclegiem w pensjonacie na lokalnej wyspie to ok. 11 000–23 000 zł. Składa się na to: loty z Polski 5000–10 000 zł, noclegi na 7 nocy 3000–6000 zł, transfery łodzią 600–2000 zł, jedzenie 1500–3000 zł, snorkeling i wycieczki 600–2000 zł. Tydzień w resorcie z transferem hydroplanem zwykle zaczyna się od ok. 25 000 zł.",
          "Plan na 9–14 dni kosztuje od 349 zł (Lot + nocleg) do 990 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. Przy podróży poślubnej – od 449 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Resort czy lokalna wyspa?",
        answer:
          "Resort, jeśli liczy się spokój, prywatność i alkohol do kolacji. Lokalna wyspa, jeśli chcesz zobaczyć Malediwy w niższym budżecie.",
      },
      {
        question: "Jaki pakiet wyżywienia wybrać?",
        answer:
          "W resortach jedzenie jest drogie, a wyjście poza wyspę niemożliwe. Najczęściej opłaca się HB lub all inclusive – liczę to w planie.",
      },
      {
        question: "Ile dni na Malediwach?",
        answer: "Minimum 7, optymalnie 9–10. Krótszy pobyt nie równoważy długiej podróży.",
      },
      {
        question: "Czy na Malediwach jest co robić poza plażą?",
        answer:
          "Głównie pod wodą: snorkeling, nurkowanie, rejsy z delfinami. Na lokalnych wyspach można też poznać codzienne życie mieszkańców. Zwiedzania w europejskim sensie nie ma.",
      },
      {
        question: "Czy Malediwy da się połączyć z innym krajem?",
        answer:
          "Tak, najczęściej z Dubajem lub Sri Lanką. Sprawdzam, czy postój w mieście przesiadkowym nie podnosi ceny biletu.",
      },
    ],
    related: [
      {
        label: "Podróż poślubna",
        href: "/podroz-poslubna",
      },
      {
        label: "Mauritius – plan podróży",
        href: "/kierunki/mauritius",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Malediwy bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
  {
    slug: "mauritius",
    path: "/kierunki/mauritius",
    title: "Mauritius plan podróży – co zobaczyć | Asystent w Podróży",
    description:
      "Mauritius – plan podróży: plaże, Chamarel, Le Morne, Black River Gorges. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 349 zł.",
    keyphrase: "Mauritius plan podróży",
    keyphrases: ["Mauritius co zobaczyć", "Mauritius ile dni", "Mauritius kiedy jechać"],
    h1: "Mauritius – indywidualny plan podróży",
    lead: "Mauritius łączy plaże z wnętrzem wyspy, w którym są wodospady i park narodowy. Plan podróży na Mauritius układam z autem na kilka dni i bazą dobraną do pory roku i wiatru.",
    breadcrumbLabel: "Mauritius",
    breadcrumbs: [
      {
        label: "Kierunki",
        href: "/kierunki",
      },
    ],
    cta: {
      label: "Zamów plan: Mauritius",
      href: "/#zamow",
    },
    image: {
      src: "/img/destination-mauritius-le-morne.jpg",
      alt: "Turkusowa laguna i rafa u stóp półwyspu Le Morne na Mauritiusie z lotu ptaka",
    },
    blocks: [
      {
        heading: "Kiedy jechać na Mauritius",
        paragraphs: [
          "Od maja do grudnia jest suchszy i chłodniejszy okres (to zima na półkuli południowej), zwykle 23–27 °C w dzień. Październik i listopad to dobre miesiące na plażę i zwiedzanie.",
          "Od stycznia do marca jest gorąco, wilgotno i istnieje ryzyko cyklonów. Ceny bywają wtedy niższe.",
        ],
      },
      {
        heading: "Mauritius – ile dni wystarczy",
        cards: [
          {
            heading: "3 dni",
            paragraphs: [
              "Za krótko na sam Mauritius przy tak długiej podróży – sprawdzi się tylko jako przedłużenie wyjazdu, na przykład do Dubaju.",
            ],
          },
          {
            heading: "7 dni",
            paragraphs: ["Jedna baza na wybrzeżu i 2–3 dni z autem na wnętrze wyspy i południe."],
          },
          {
            heading: "14 dni",
            paragraphs: [
              "Dwie bazy (na przykład zachód i wschód) albo Mauritius z wyspą Reunion lub z Dubajem.",
            ],
          },
        ],
      },
      {
        heading: "Jak dostać się na Mauritius z Polski",
        paragraphs: [
          "Na Mauritius lecisz z przesiadką, najczęściej w Dubaju, Paryżu lub Stambule. Lot z przesiadką trwa zwykle kilkanaście godzin.",
        ],
      },
      {
        heading: "Gdzie spać na Mauritiusie",
        cards: [
          {
            heading: "Zachód – Flic en Flac, Le Morne",
            paragraphs: ["Zachody słońca, spokojna woda zimą i kitesurfing przy Le Morne."],
          },
          {
            heading: "Północ – Grand Baie",
            paragraphs: ["Najwięcej restauracji i wycieczek, dobra baza dla rodzin."],
          },
          {
            heading: "Wschód – Belle Mare",
            paragraphs: [
              "Długie plaże i luksusowe resorty. Od czerwca do sierpnia wieje tam więcej.",
            ],
          },
        ],
      },
      {
        heading: "Mauritius – co zobaczyć: przykładowy szkic 3 dni",
        paragraphs: ["Przykład na 3 dni z autem."],
        cards: [
          {
            heading: "Dzień 1: Południowy zachód",
            paragraphs: [
              "Chamarel z ziemią siedmiu kolorów i wodospadem, Park Narodowy Black River Gorges, zachód słońca przy Le Morne.",
            ],
          },
          {
            heading: "Dzień 2: Laguna",
            paragraphs: ["Rejs katamaranem na Île aux Cerfs albo snorkeling w Blue Bay."],
          },
          {
            heading: "Dzień 3: Północ i stolica",
            paragraphs: [
              "Targ w Port Louis, ogród botaniczny w Pamplemousses, kolacja w Grand Baie.",
            ],
          },
        ],
        links: [
          {
            label: "Zobacz, jak wygląda pełny plan PDF",
            href: "/przykladowy-plan",
          },
        ],
      },
      {
        heading: "Mauritius – praktyczne wskazówki",
        paragraphs: [
          "Mauritius jest mały, ale drogi w głębi wyspy są wąskie, a ruch lewostronny. Przejazd z północy na południe zajmuje 1,5–2 godziny. Przy jednej bazie planuję 2–3 dni zwiedzania i resztę na plaży.",
          "Sezon wiatrów od czerwca do sierpnia wpływa na wybór plaży i hotelu. Wschodnie wybrzeże jest wtedy bardziej wietrzne, a zachodnie – spokojniejsze i cieplejsze.",
        ],
        bullets: [
          "Ruch jest lewostronny – przy wynajmie auta zapytaj o pełne ubezpieczenie.",
          "Na rejsy katamaranem rezerwuj miejsce z wyprzedzeniem w sezonie.",
          "W Port Louis targ najlepiej odwiedzić rano.",
          "Wejście na Le Morne wymaga dobrej kondycji – część trasy prowadzi stromym podejściem.",
        ],
      },
      {
        heading: "Ile kosztuje wyjazd na Mauritius orientacyjnie",
        paragraphs: [
          "Orientacyjnie, zależnie od terminu: tydzień na Mauritiusie dla 2 osób to ok. 11 000–25 000 zł. Składa się na to: loty z Polski 5000–9000 zł, noclegi na 7 nocy 3000–9000 zł, wynajem auta z paliwem 1000–2000 zł, jedzenie 1800–3500 zł, wycieczki i atrakcje 400–1200 zł. Najwięcej zależy od noclegu: apartamenty i małe hotele są kilka razy tańsze niż resorty all inclusive.",
          "Plan na 9–14 dni kosztuje od 349 zł (Lot + nocleg) do 990 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. Przy podróży poślubnej – od 449 zł.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy na Mauritiusie potrzebne jest auto?",
        answer:
          "Na zwiedzanie tak. Ruch jest lewostronny. Alternatywą jest kierowca na wybrane dni.",
      },
      {
        question: "Mauritius czy Malediwy?",
        answer:
          "Mauritius – plaże i zwiedzanie. Malediwy – jedna wyspa, rafa i spokój. Mauritius zwykle wychodzi taniej przy tym samym standardzie.",
      },
      {
        question: "Którą stronę wyspy wybrać zimą?",
        answer:
          "W miesiącach od czerwca do sierpnia częściej wybieram zachód lub północ, bo na wschodzie mocniej wieje.",
      },
      {
        question: "Ile dni na Mauritius?",
        answer: "Minimum 9–10 dni. Krótszy pobyt nie równoważy długiego lotu z przesiadką.",
      },
      {
        question: "Czy Mauritius nadaje się na podróż poślubną?",
        answer:
          "Tak. Łączy plaże i resorty z kilkoma dniami zwiedzania wyspy. Często proponuję połączenie z Dubajem na początku lub końcu.",
      },
      {
        question: "Czy na Mauritiusie można nurkować?",
        answer:
          "Tak, między innymi przy Blue Bay i na północy wyspy. W planie podaję centra nurkowe z certyfikatem.",
      },
    ],
    related: [
      {
        label: "Podróż poślubna",
        href: "/podroz-poslubna",
      },
      {
        label: "Malediwy – plan podróży",
        href: "/kierunki/malediwy",
      },
      {
        label: "Cennik planu podróży",
        href: "/cennik",
      },
      {
        label: "Wszystkie kierunki",
        href: "/kierunki",
      },
    ],
    endCta: {
      heading: "Mauritius bez godzin researchu",
      text: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin.",
    },
  },
];
