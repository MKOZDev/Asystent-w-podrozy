(function(){
var K = function(slug, o){
 var b = [
  { h2: "Kiedy jechać " + o.do, p: o.when },
  { h2: o.name + " – ile dni wystarczy", h3: [ { h: "3 dni", p: [o.d3] }, { h: "7 dni", p: [o.d7] }, { h: "14 dni", p: [o.d14] } ] },
  { h2: "Jak dostać się " + o.do + " z Polski", p: o.get },
  { h2: "Gdzie spać " + o.loc, h3: o.stay.map(function(s){ return { h: s[0], p: [s[1]] }; }) },
  { h2: o.name + " – co zobaczyć: przykładowy szkic 3 dni", p: [o.sketchIntro], h3: o.sketch.map(function(s, i){ return { h: "Dzień " + (i + 1) + ": " + s[0], p: [s[1]] }; }), links: [["Zobacz, jak wygląda pełny plan PDF", "#/przykladowy-plan"]] },
  { h2: "Ile kosztuje wyjazd " + o.do + " orientacyjnie", p: ["[UZUPEŁNIJ: orientacyjne koszty wyjazdu " + o.do + " dla 2 osób na 7 dni – loty, noclegi, transport, jedzenie, atrakcje].", o.price] }
 ];
 window.AWP_PAGES["kierunki/" + slug] = {
  t: o.t, d: o.d, kw: o.kw + " plan podróży", kw2: o.kw + " co zobaczyć; " + o.kw + " ile dni; " + o.kw + " kiedy jechać",
  h1: o.name + " – indywidualny plan podróży", lead: o.lead, self: o.name, crumb: [["Kierunki", "#/kierunki"]],
  cta: ["Zamów plan: " + o.name, "#zamow"], img: o.img, b: b, faq: o.faq,
  rel: (o.rel || []).concat([["Cennik planu podróży", "#/cennik"], ["Wszystkie kierunki", "#/kierunki"]]),
  end: { h: o.name + " bez godzin researchu", p: "Wybierz pakiet i wypełnij formularz – to ok. 5 minut. Plan PDF z linkami dostaniesz w ciągu 24 godzin." }
 };
};
window.AWP_PAGES = window.AWP_PAGES || {};
var EX = {
 "wlochy": {
  "h2": "Włochy – na co uważać przy planowaniu",
  "p": [
   "Najczęstszy błąd to zbyt wiele miast w zbyt krótkim czasie. Pociągi Frecciarossa i Italo są szybkie, ale każda zmiana hotelu zabiera pół dnia: wymeldowanie, dojazd na dworzec, przejazd, zameldowanie. Przy tygodniu proponuję dwie bazy, nie cztery.",
   "Drugi błąd to bilety kupowane na miejscu. Koloseum, Muzea Watykańskie, Galeria Uffizi i Ostatnia Wieczerza w Mediolanie mają limity wejść i w sezonie wyprzedają się na kilka tygodni naprzód. W planie podaję linki do oficjalnej sprzedaży i godzinę, na którą warto rezerwować."
  ],
  "ul": [
   "W kościołach obowiązuje zakrycie ramion i kolan – dotyczy to także Bazyliki św. Piotra.",
   "W wielu miastach do ceny noclegu dochodzi opłata miejska płatna na miejscu.",
   "W restauracjach w Rzymie i Wenecji sprawdzaj, czy w cenie jest coperto, czyli opłata za nakrycie.",
   "Pociągi regionalne kupujesz bez miejscówki, ale bilet trzeba skasować przed wejściem do wagonu."
  ]
 },
 "hiszpania": {
  "h2": "Hiszpania – praktyczne wskazówki",
  "p": [
   "Hiszpania ma świetną kolej dużych prędkości. Madryt–Sewilla to ok. 2,5 godziny, Madryt–Barcelona ok. 3 godzin, więc przy dłuższym wyjeździe często opłaca się pociąg zamiast lotu krajowego. Bilety AVE i tańszych przewoźników tanieją, gdy kupujesz je z wyprzedzeniem.",
   "W Barcelonie i Madrycie wiele muzeów ma godziny bezpłatnego wstępu, zwykle wieczorem lub w niedzielę po południu. W planie zaznaczam je, jeśli pasują do Twojego rytmu dnia."
  ],
  "ul": [
   "Sagrada Família, Park Güell i Alhambra sprzedają bilety na konkretną godzinę – bez rezerwacji często nie wejdziesz.",
   "W sierpniu w mniejszych miastach część rodzinnych restauracji jest zamknięta na urlop.",
   "Na Costa del Sol i w Andaluzji auto ułatwia dojazd do białych miasteczek, ale w centrach Sewilli i Granady parkowanie jest trudne.",
   "W Barcelonie uważaj na kieszonkowców w metrze i przy Las Ramblas."
  ]
 },
 "portugalia": {
  "h2": "Portugalia – praktyczne wskazówki",
  "p": [
   "Lizbona i Porto są położone na wzgórzach. Plan dnia układam tak, żeby schodzić w dół, a pod górę podjeżdżać tramwajem, windą lub kolejką. Przy dzieciach i wózku to robi dużą różnicę.",
   "Pociągi dalekobieżne CP między Lizboną, Porto i Algarve mają miejsca numerowane. Bilety najtaniej kupić online kilka dni wcześniej, zwłaszcza w piątki i niedziele."
  ],
  "ul": [
   "Na autostradach w Portugalii działa system elektronicznych opłat – przy wynajmie auta zapytaj o urządzenie do automatycznego poboru.",
   "W restauracjach przystawki podane na stół (pieczywo, oliwki, ser) są płatne, jeśli je zjesz.",
   "Pałace w Sintrze i klasztor w Belém mają wejścia na godzinę – rezerwuj na otwarcie.",
   "Kąpiel w oceanie wymaga uwagi na fale i flagi ratowników, zwłaszcza na zachodnim wybrzeżu."
  ]
 },
 "madera": {
  "h2": "Madera – praktyczne wskazówki",
  "p": [
   "Pogoda na Maderze zmienia się w ciągu godzin i różni się między stronami wyspy. Plan zawsze ma wariant: jeśli na Pico do Arieiro są chmury, zamieniam dni i jedziesz na zachód wyspy albo na lewadę na południu.",
   "Drogi są kręte i strome, ale dobrze utrzymane, a nowe tunele skracają przejazdy. Mimo to czas jazdy liczę z zapasem – 40 km potrafi zająć godzinę."
  ],
  "ul": [
   "Na szlaki zabierz kurtkę przeciwdeszczową i czołówkę – część lewad prowadzi przez tunele.",
   "Parking przy popularnych szlakach zapełnia się rano – w planie podaję, o której najlepiej wyjechać.",
   "Wybrzeże jest skaliste; do kąpieli najlepsze są baseny naturalne w Porto Moniz i Seixal oraz plaża Calheta.",
   "Przy szlakach górskich sprawdzaj komunikaty o zamknięciach po ulewach lub pożarach."
  ]
 },
 "grecja": {
  "h2": "Grecja – praktyczne wskazówki",
  "p": [
   "Przy wyjeździe z promami ustawiam przeprawy rano lub w południe i zostawiam dzień zapasu przed lotem powrotnym. Na trasach Cyklad w sezonie pływają szybkie katamarany i wolniejsze promy – szybsze są droższe i bardziej wrażliwe na wiatr.",
   "Na Krecie, Rodos i Korfu auto pozwala zobaczyć plaże, do których nie dojeżdża autobus. Drogi w górach są wąskie, więc czas jazdy liczę realnie, nie według nawigacji."
  ],
  "ul": [
   "Akropol sprzedaje bilety na konkretną godzinę wejścia – latem wybieraj otwarcie, przed upałem.",
   "Na wyspach w sierpniu noclegi kończą się szybko, zwłaszcza w okolicy 15 sierpnia.",
   "Część plaż ma płatne leżaki – w planie zaznaczam, gdzie są darmowe miejsca.",
   "Woda z kranu na wielu wyspach nie nadaje się do picia."
  ]
 },
 "chorwacja": {
  "h2": "Chorwacja – praktyczne wskazówki",
  "p": [
   "Przy wyjeździe autem dzielę dojazd tak, żeby nie wjeżdżać w sobotnie korki przy granicy i na autostradzie A1 w szczycie sezonu. Często opłaca się wyjazd w piątek wieczorem albo w niedzielę.",
   "Na wyspach liczba miejsc na promach z autem jest ograniczona. Jeśli auto nie jest potrzebne na wyspie, proponuję zostawić je na lądzie i płynąć katamaranem."
  ],
  "ul": [
   "Na stare miasto w Dubrowniku najlepiej wejść rano lub po 18:00, gdy statki wycieczkowe odpływają.",
   "Plaże w Chorwacji są głównie kamieniste – warto zabrać buty do wody.",
   "W wielu apartamentach płatność za taksę turystyczną odbywa się na miejscu.",
   "Parki narodowe Krka i Plitwice zwiedzaj rano – po południu jest najwięcej ludzi."
  ]
 },
 "wyspy-kanaryjskie": {
  "h2": "Wyspy Kanaryjskie – praktyczne wskazówki",
  "p": [
   "Na każdej wyspie pogoda różni się między północą a południem. Na Teneryfie północ bywa pochmurna, gdy na południu świeci słońce, a w okolicy Teide jest o kilkanaście stopni chłodniej niż na plaży.",
   "Przy dwóch wyspach w jednym wyjeździe sprawdzam, czy da się przylecieć na jedną, a wrócić z drugiej. To często oszczędza powrót promem ostatniego dnia."
  ],
  "ul": [
   "Na szczyt Teide potrzebne jest bezpłatne pozwolenie, które rezerwuje się z wyprzedzeniem.",
   "Na Lanzarote i Fuerteventurze wieje mocniej – plaże wybieram pod kierunek wiatru.",
   "Ocean bywa wzburzony; kąpiel tylko na plażach z ratownikiem.",
   "W szczycie zimowym (święta, ferie) najlepsze hotele rodzinne rezerwuje się kilka miesięcy wcześniej."
  ]
 },
 "islandia": {
  "h2": "Islandia – praktyczne wskazówki",
  "p": [
   "Islandia jest droga, a noclegi poza Reykjavikiem są nieliczne. Przy trasie dookoła wyspy rezerwuję noclegi od razu po potwierdzeniu planu, bo w sezonie w wielu miejscach jest tylko kilka guesthouse’ów.",
   "Pogoda zmienia plan częściej niż gdziekolwiek indziej. Dlatego przy każdym dniu podaję wariant na silny wiatr lub deszcz i zostawiam jeden dzień zapasu przed lotem."
  ],
  "ul": [
   "Na plaży Reynisfjara trzymaj się z dala od wody – zdarzają się niebezpieczne fale.",
   "Stacje benzynowe na wschodzie i północy bywają odległe – tankuj przy każdej okazji.",
   "Gorące źródła i baseny są w każdym miasteczku i są dużo tańsze niż znane laguny.",
   "Przy wejściu do basenu obowiązuje prysznic bez stroju."
  ]
 },
 "japonia": {
  "h2": "Japonia – praktyczne wskazówki",
  "p": [
   "Japonia jest bezpieczna i dobrze zorganizowana, ale ma swoje zasady. W plan wpisuję godziny zamknięcia świątyń (zwykle ok. 16:30–17:00), dni zamknięcia muzeów i godziny, kiedy w pociągach podmiejskich jest najtłoczniej.",
   "Do Kioto i Tokio warto przyjechać z lekkim bagażem albo wysłać walizkę usługą przewozu bagażu między hotelami. W Shinkansenach na duże walizki trzeba rezerwować specjalne miejsca."
  ],
  "ul": [
   "Wiele świątyń i ogrodów zamyka się wcześnie – zwiedzanie zaczynaj rano.",
   "Na ulicy rzadko są kosze na śmieci – zabierz woreczek.",
   "W niektórych restauracjach zamawiasz w automacie przy wejściu.",
   "Napiwki nie są w zwyczaju."
  ]
 },
 "tajlandia": {
  "h2": "Tajlandia – praktyczne wskazówki",
  "p": [
   "Przy łączeniu Bangkoku z wyspami najwięcej czasu zabierają przejazdy: lot krajowy, transfer do portu i łódź. Dlatego dzień przejazdu planuję bez zwiedzania i z rezerwą na opóźnienia promów.",
   "Na wyspach Andamanu najpiękniejsze miejsca, jak Maya Bay czy Koh Phi Phi, odwiedza się łodzią. Proponuję wycieczki wcześnie rano albo rejs prywatną łodzią long-tail, gdy jest Was czworo."
  ],
  "ul": [
   "W świątyniach obowiązuje strój zakrywający ramiona i kolana.",
   "Maya Bay bywa zamykana sezonowo dla regeneracji przyrody – sprawdzam to przed wysłaniem planu.",
   "Na skuterze tylko z kaskiem i ubezpieczeniem, które to obejmuje.",
   "Pij wodę butelkowaną i uważaj na lód w małych budkach."
  ]
 },
 "bali": {
  "h2": "Bali – praktyczne wskazówki",
  "p": [
   "Na Bali odległości liczy się w czasie, nie w kilometrach. Przejazd z Ubud do Uluwatu to ok. 50 km, ale w korkach potrafi trwać 2 godziny. Dlatego dzielę wyspę na strefy i nie planuję dojazdów tam i z powrotem w jeden dzień.",
   "W marcu obchodzony jest Nyepi, balijski Dzień Ciszy. Przez całą dobę lotnisko jest zamknięte, a turyści nie mogą wychodzić z hotelu. Jeśli Twój termin na niego trafia, uwzględniam to w planie."
  ],
  "ul": [
   "Do świątyń wchodzisz w sarongu – zwykle można go wypożyczyć przy wejściu.",
   "Na Nusa Penida drogi są w złym stanie; lepiej wynająć kierowcę niż skuter.",
   "Przy wodospadach i klifach zwracaj uwagę na tabliczki ostrzegawcze.",
   "Pij wodę butelkowaną, także do mycia zębów."
  ]
 },
 "malediwy": {
  "h2": "Malediwy – praktyczne wskazówki",
  "p": [
   "Cena resortu to nie wszystko. Do kosztu willi dochodzą transfer, który w dalekich atolach kosztuje kilkaset dolarów od osoby, podatki i opłaty serwisowe oraz wyżywienie. W planie podaję pełną kwotę, żeby porównanie resortów było uczciwe.",
   "Na lokalnych wyspach dobrze sprawdzają się guesthouse’y z wycieczkami na sandbanki i snorkeling. To dobry wybór na pierwszy kontakt z Malediwami albo przy niższym budżecie."
  ],
  "ul": [
   "Wodnosamoloty latają tylko w dzień – przy wieczornym przylocie potrzebny jest nocleg w Male lub na wyspie obok lotniska.",
   "Rafa domowa resortu ma ogromne znaczenie przy snorkelingu – sprawdzam ją przy każdej propozycji.",
   "Na lokalnych wyspach obowiązuje zakaz alkoholu i skromny strój poza plażą turystyczną.",
   "Zabierz krem z filtrem przyjaznym rafie."
  ]
 },
 "mauritius": {
  "h2": "Mauritius – praktyczne wskazówki",
  "p": [
   "Mauritius jest mały, ale drogi w głębi wyspy są wąskie, a ruch lewostronny. Przejazd z północy na południe zajmuje 1,5–2 godziny. Przy jednej bazie planuję 2–3 dni zwiedzania i resztę na plaży.",
   "Sezon wiatrów od czerwca do sierpnia wpływa na wybór plaży i hotelu. Wschodnie wybrzeże jest wtedy bardziej wietrzne, a zachodnie – spokojniejsze i cieplejsze."
  ],
  "ul": [
   "Ruch jest lewostronny – przy wynajmie auta zapytaj o pełne ubezpieczenie.",
   "Na rejsy katamaranem rezerwuj miejsce z wyprzedzeniem w sezonie.",
   "W Port Louis targ najlepiej odwiedzić rano.",
   "Wejście na Le Morne wymaga dobrej kondycji – część trasy prowadzi stromym podejściem."
  ]
 }
};
var EU = "Plan wyjazdu na tydzień kosztuje od 249 zł (Lot + nocleg) do 649 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. City break do 4 dni – od 149 zł.";
var FAR = "Plan na 9–14 dni kosztuje od 349 zł (Lot + nocleg) do 990 zł (Pełny plan dzień po dniu) za cały wyjazd do 4 osób. Przy podróży poślubnej – od 449 zł.";

K("wlochy", { name: "Włochy", kw: "Włochy", do: "do Włoch", loc: "we Włoszech",
 t: "Włochy plan podróży – kiedy jechać | Asystent w Podróży",
 d: "Włochy – plan podróży na 3, 7 lub 14 dni: kiedy jechać, gdzie spać w Rzymie, Florencji i na Amalfi, szkic 3 dni. Plan PDF w 24 h, od 149 zł.",
 lead: "Włochy to kierunek, który da się zaplanować na weekend w Rzymie albo na dwa tygodnie od Wenecji po Sycylię. Plan podróży po Włoszech układam tak, żeby nie stać w kolejkach i nie spędzać połowy dnia w pociągu.",
 img: { id: "positano", alt: "Kolorowe domy Positano na zboczu nad morzem, wybrzeże Amalfi" },
 when: ["Najlepsze miesiące to kwiecień–czerwiec oraz wrzesień–październik. Jest ciepło, ale da się zwiedzać w ciągu dnia. W lipcu i sierpniu w Rzymie i Florencji upał często przekracza 35 °C, a wokół 15 sierpnia (Ferragosto) część lokali w miastach jest zamknięta, a wybrzeża są pełne.", "Zimą dobrze sprawdzają się miasta: Rzym, Bolonia, Turyn. Wybrzeże Amalfi i Cinque Terre poza sezonem są spokojne, ale część hoteli i promów nie działa."],
 d3: "Jedno miasto bez pośpiechu: Rzym, Florencja z Pizą albo Wenecja z wyspami Murano i Burano.",
 d7: "Dwa miejsca: Rzym i Florencja pociągiem w 1,5 godziny albo Neapol z wybrzeżem Amalfi i Capri. Na Toskanię z autem warto przeznaczyć co najmniej 3 noce w jednej bazie.",
 d14: "Trasa z północy na południe: Wenecja, Florencja, Toskania, Rzym i Amalfi albo Sycylia objazdem autem z noclegami w 3–4 miejscach.",
 get: ["Do Rzymu, Mediolanu, Bergamo, Bolonii, Neapolu, Wenecji, na Sycylię i do Apulii latają bezpośrednie połączenia z kilku polskich lotnisk. Rozkład zmienia się sezonowo, dlatego w planie podaję połączenia aktualne w Twoim terminie.", "Przy wyjazdach na północ Włoch rozważam też dojazd autem, zwłaszcza z południa Polski i z dziećmi."],
 stay: [["Rzym", "Monti i okolice Termini to dobry dostęp do metra, Trastevere ma klimat, ale wieczorem bywa głośno. Prati jest spokojne i blisko Watykanu."], ["Florencja", "Centrum w obrębie murów pozwala chodzić wszędzie pieszo. Oltrarno jest cichsze i ma lepsze restauracje dla miejscowych."], ["Wybrzeże Amalfi", "Positano wygląda jak z pocztówki, ale ma dużo schodów i wysokie ceny. Sorrento jest wygodniejszą bazą z promami i pociągiem do Pompejów."], ["Toskania", "Agroturystyka między Sieną a Florencją, z autem. Do zabytkowych centrów nie wjeżdżaj – obowiązują strefy ZTL z mandatami."]],
 sketchIntro: "Przykład dla Rzymu w maju, dla pary, w umiarkowanym tempie.",
 sketch: [["Starożytny Rzym", "Koloseum z biletem na wyznaczoną godzinę, Forum Romanum i Palatyn. Po południu Monti, wieczorem spacer na Piazza Navona."], ["Watykan i Prati", "Muzea Watykańskie rano, z rezerwacją. Bazylika św. Piotra, obiad w Prati, wieczór na Zatybrzu."], ["Barok i widoki", "Fontanna di Trevi przed 8:00, Panteon, Schody Hiszpańskie. Zachód słońca z Pincio nad Piazza del Popolo."]],
 price: EU,
 faq: [["Czy Muzea Watykańskie są otwarte w niedzielę?", "Zwykle nie – otwarte są tylko w ostatnią niedzielę miesiąca, wtedy z darmowym wejściem i długą kolejką. W planie ustawiam je w dzień powszedni, rano."], ["Czy w Toskanii potrzebne jest auto?", "Do zwiedzania miasteczek i winnic tak. Florencję, Sienę i Pizę połączysz też pociągiem i autobusem."], ["Jak poruszać się po Cinque Terre?", "Pociągiem między pięcioma wioskami, a w sezonie także łodzią. Część szlaków między wioskami bywa zamknięta po osuwiskach – sprawdzam to przed wysłaniem planu."]],
 rel: [["Plan city breaku", "#/pakiety/city-break"], ["Podróż poślubna", "#/podroz-poslubna"]]
});

K("hiszpania", { name: "Hiszpania", kw: "Hiszpania", do: "do Hiszpanii", loc: "w Hiszpanii",
 t: "Hiszpania plan podróży – co zobaczyć | Asystent w Podróży",
 d: "Hiszpania – plan podróży: Barcelona, Madryt, Andaluzja. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni. Plan PDF z linkami w 24 h, od 149 zł.",
 lead: "Hiszpania daje dużo możliwości na jeden urlop: city break w Barcelonie, Andaluzję z Alhambrą albo tydzień na wybrzeżu z wycieczkami. Plan podróży po Hiszpanii zaczynam od tego, ile chcesz zwiedzać, a ile leżeć na plaży.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – Alhambra w Grenadzie z górami Sierra Nevada w tle" },
 when: ["Na zwiedzanie najlepsze są kwiecień–czerwiec i wrzesień–październik. Latem w Sewilli i Kordobie temperatury przekraczają 40 °C, więc zwiedzanie przenosi się na rano i wieczór.", "Na plażę: od czerwca do września na Costa del Sol i Costa Blanca. Barcelona w sierpniu jest tłoczna, a część lokalnych restauracji ma urlop."],
 d3: "Barcelona albo Madryt z jednodniowym wyjazdem do Toledo lub Segowii.",
 d7: "Andaluzja: Malaga, Granada, Sewilla, Kordoba. Między miastami najwygodniej jeździć pociągiem lub autobusem, auto przydaje się na białe miasteczka.",
 d14: "Madryt z Andaluzją, albo Barcelona z Walencją i wybrzeżem. Możliwe też połączenie z Majorką promem lub krótkim lotem.",
 get: ["Bezpośrednie loty z Polski obsługują między innymi Barcelonę, Madryt, Malagę, Alicante, Walencję i Palmę. Część połączeń działa tylko w sezonie.", "Na Andaluzję często opłaca się przylot do Malagi i powrót z Sewilli – sprawdzam, czy taka kombinacja nie podnosi ceny."],
 stay: [["Barcelona", "Eixample ma dobrą komunikację i spokojniejsze noce. Gràcia jest lokalna i ma dużo placów. Okolice Las Ramblas odradzam przez hałas i kieszonkowców."], ["Sewilla", "Santa Cruz i centrum, żeby chodzić pieszo, Triana po drugiej stronie rzeki – trochę taniej i bardziej lokalnie."], ["Granada", "Albaicín ma widok na Alhambrę, ale strome uliczki. Z walizką wygodniej w centrum przy katedrze."]],
 sketchIntro: "Przykład dla Barcelony w październiku, pierwsza wizyta.",
 sketch: [["Gaudí", "Sagrada Família z biletem na rano, spacer przez Eixample obok Casa Batlló i Casa Milà. Wieczór w Gràcii."], ["Stare miasto i plaża", "Dzielnica Gotycka, El Born, Muzeum Picassa. Po południu Barceloneta, kolacja w porcie."], ["Park i wzgórze", "Park Güell z biletem na godzinę, potem Montjuïc kolejką linową i zachód słońca przy Bunkers del Carmel."]],
 price: EU,
 faq: [["Kiedy kupić bilety do Alhambry?", "Najlepiej od razu po rezerwacji lotu. W sezonie wejściówki do Pałaców Nasrydów wyprzedają się z kilkutygodniowym wyprzedzeniem. Podaję link do oficjalnej sprzedaży."], ["O której Hiszpanie jedzą kolację?", "Zwykle po 20:30–21:00. Wiele restauracji między 16:00 a 20:00 nie podaje ciepłych dań, więc uwzględniam to w planie dnia."], ["Czy po Andaluzji jeździć autem?", "Między dużymi miastami wygodny jest pociąg. Auto przydaje się na białe miasteczka i Rondę."]]
});

K("portugalia", { name: "Portugalia", kw: "Portugalia", do: "do Portugalii", loc: "w Portugalii",
 t: "Portugalia plan podróży – ile dni | Asystent w Podróży",
 d: "Portugalia – plan podróży: Lizbona, Porto, Algarve. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF z linkami w 24 h, od 149 zł za wyjazd.",
 lead: "Portugalia jest na tyle mała, że w tydzień połączysz Lizbonę z wybrzeżem Algarve, a w dwa tygodnie przejedziesz kraj z północy na południe. Plan podróży po Portugalii zawsze zaczynam od decyzji, gdzie potrzebne jest auto, a gdzie nie.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – żółty tramwaj na stromej uliczce w Lizbonie" },
 when: ["Kwiecień–czerwiec i wrzesień–październik to dobry czas na zwiedzanie i plaże. Latem w Lizbonie jest ciepło, ale nie tak gorąco jak w Hiszpanii, za to w głębi lądu, na przykład w Alentejo, upał jest duży.", "Ocean w Algarve jest chłodniejszy niż Morze Śródziemne – latem zwykle ok. 20 °C. Zimą Lizbona i Porto sprawdzają się na city break, choć zdarzają się deszczowe tygodnie."],
 d3: "Lizbona z jednodniowym wyjazdem do Sintry albo Porto z rejsem po Duero.",
 d7: "Lizbona i Algarve: 3 noce w stolicy, pociąg na południe, 4 noce na wybrzeżu z autem na kilka dni.",
 d14: "Porto, dolina Duero, Coimbra, Lizbona, Alentejo i Algarve. Taką trasę planuję z autem od Porto i jego zwrotem w Faro.",
 get: ["Do Lizbony, Porto i Faro latają bezpośrednie połączenia z kilku polskich lotnisk. Często opłaca się przylot do jednego miasta i wylot z innego – w planie porównuję obie opcje."],
 stay: [["Lizbona", "Chiado i Baixa to płaski teren i dobre metro. Alfama ma klimat, ale strome uliczki i schody – z walizką bywa trudno."], ["Porto", "Ribeira nad rzeką jest najbardziej malownicza i najgłośniejsza. Baixa i okolice Bolhão są wygodniejsze."], ["Algarve", "Lagos na zachodzie ma najwięcej klifów i plaż w zasięgu spaceru. Tavira na wschodzie jest spokojniejsza i lepsza dla rodzin."]],
 sketchIntro: "Przykład dla Lizbony w maju, w umiarkowanym tempie.",
 sketch: [["Baixa, Chiado, Alfama", "Praça do Comércio, Rua Augusta, zamek św. Jerzego. Wieczór w Alfamie z fado – z rezerwacją."], ["Belém", "Klasztor Hieronimitów na otwarcie, Pastéis de Belém, Wieża Belém. Zachód słońca z Miradouro de Santa Catarina."], ["Sintra", "Pociąg z Rossio, pałac Pena z wejściem na wyznaczoną godzinę, Quinta da Regaleira. Powrót na kolację w Lizbonie."]],
 price: EU,
 faq: [["Czy w Lizbonie potrzebne jest auto?", "Nie. Metro, tramwaje i pociągi wystarczą, a parkowanie jest drogie i trudne. Auto przydaje się dopiero w Algarve albo w Alentejo."], ["Czy połączysz Portugalię z Maderą?", "Tak, z przesiadką w Lizbonie. Maderę opisuję na osobnej stronie, bo to zupełnie inny wyjazd."], ["Ile dni na Algarve?", "Na zachodnią część wybrzeża wystarczą 3–4 dni. Cały pas od Sagres po Tavirę to raczej tydzień."]],
 rel: [["Przykładowy plan: Lizbona i Algarve", "#/przykladowy-plan"], ["Madera – plan podróży", "#/kierunki/madera"]]
});

K("madera", { name: "Madera", kw: "Madera", do: "na Maderę", loc: "na Maderze",
 t: "Madera plan podróży – kiedy jechać | Asystent w Podróży",
 d: "Madera – plan podróży: lewady, Pico Ruivo, Funchal. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni z autem. Plan PDF w 24 h, od 149 zł za wyjazd.",
 lead: "Madera to wyspa na szlaki, punkty widokowe i krótkie przejazdy autem przez tunele. Plan podróży na Maderę układam pod pogodę: inaczej jest na słonecznym południu, inaczej na wilgotnej północy i w górach.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – szlak wzdłuż lewady wśród zielonych zboczy Madery" },
 when: ["Madera ma łagodny klimat przez cały rok, zwykle 17–25 °C na wybrzeżu. Najsuchsze są miesiące od maja do września. Zimą częściej pada, zwłaszcza na północy i w górach, ale w Funchal nadal bywa ciepło.", "Na szlaki górskie najlepszy jest okres od wiosny do jesieni. W górach temperatura może być o 10 stopni niższa niż na wybrzeżu."],
 d3: "Funchal, jedna lewada i wschód słońca na Pico do Arieiro. Na więcej nie wystarczy czasu.",
 d7: "Optymalna długość: 2 bazy noclegowe, auto na cały pobyt, 4–5 szlaków i dzień odpoczynku nad basenem naturalnym.",
 d14: "Madera z Porto Santo (prom lub krótki lot) albo z Lizboną na początku lub na końcu.",
 get: ["W sezonie działają bezpośrednie loty z kilku polskich lotnisk do Funchal. Poza nimi lecisz z przesiadką, najczęściej w Lizbonie.", "Lotnisko w Funchal bywa zamykane przy silnym wietrze, a samoloty lądują wtedy na Porto Santo lub w Lizbonie. W planie uwzględniam zapas czasu przed lotem powrotnym."],
 stay: [["Funchal", "Najwięcej restauracji i wygodna baza na wschodnią część wyspy. Zone Velha jest najbardziej klimatyczna."], ["Południowy zachód – Calheta, Ponta do Sol", "Najwięcej słońca i blisko do szlaków w zachodniej części wyspy."], ["Północ – Santana, Porto Moniz", "Spokojniej i zieleniej, ale częściej pochmurno. Dobre na 1–2 noce."]],
 sketchIntro: "Przykład na 3 dni z autem, dla osób chodzących po górach.",
 sketch: [["Najwyższe szczyty", "Wschód słońca na Pico do Arieiro, przejście na Pico Ruivo i powrót. Po południu odpoczynek w Funchal."], ["Lewady", "Levada do Caldeirão Verde albo 25 Fontes, w zależności od pogody. Wieczorem Porto Moniz i baseny naturalne."], ["Wschód wyspy", "Ponta de São Lourenço rano, zanim zrobi się gorąco. Popołudnie w Funchal: targ Mercado dos Lavradores i kolejka na Monte."]],
 price: EU,
 faq: [["Czy na Maderze potrzebne jest auto?", "Tak, jeśli chcesz chodzić po szlakach. Autobusy dojeżdżają w wiele miejsc, ale rzadko i nie na wschód słońca."], ["Czy za szlaki trzeba płacić?", "Na części oficjalnych szlaków obowiązuje opłata i rejestracja online. Przed wysłaniem planu sprawdzam aktualne zasady i daję link."], ["Madera czy Wyspy Kanaryjskie?", "Madera to bardziej szlaki i zieleń, Kanary – więcej plaż i słońca zimą. Opisz w formularzu, co lubisz, a doradzę."]],
 rel: [["Portugalia – plan podróży", "#/kierunki/portugalia"], ["Wyspy Kanaryjskie", "#/kierunki/wyspy-kanaryjskie"]]
});

K("grecja", { name: "Grecja", kw: "Grecja", do: "do Grecji", loc: "w Grecji",
 t: "Grecja plan podróży – wyspy i Ateny | Asystent w Podróży",
 d: "Grecja – plan podróży: Ateny, Cyklady, Kreta. Kiedy jechać, ile dni, które wyspy połączyć promem i szkic 3 dni. Plan PDF w 24 h, od 149 zł za wyjazd.",
 lead: "Grecja to setki wysp i najczęstsze pytanie: którą wybrać. Plan podróży po Grecji zaczynam od tego, czy wolisz jedną wyspę z autem, czy kilka połączonych promami.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – białe domy i niebieskie kopuły na Cykladach nad morzem" },
 when: ["Maj, czerwiec i wrzesień to najlepszy czas: ciepłe morze, mniej ludzi i niższe ceny noclegów niż w szczycie. W lipcu i sierpniu na Cykladach często wieje silny wiatr meltemi, który potrafi odwołać promy.", "Październik dobrze sprawdza się na Krecie i Rodos. Zimą większość małych wysp zamiera – hotele i część połączeń promowych nie działa."],
 d3: "Ateny z Akropolem, muzeum i jednodniowym rejsem na Eginę albo wyspa z bezpośrednim lotem, na przykład Korfu.",
 d7: "Ateny i 1–2 wyspy Cyklad, na przykład Naxos i Paros, połączone promem. Albo tydzień na Krecie z autem.",
 d14: "Island hopping przez 3–4 wyspy albo cała Kreta z noclegami na zachodzie i wschodzie.",
 get: ["W sezonie z Polski latają bezpośrednie połączenia do Aten i na wiele wysp: Kretę, Rodos, Korfu, Zakynthos, Kos. Na mniejsze wyspy dolatujesz przez Ateny albo płyniesz promem z Pireusu lub Rafiny.", "Bilety na promy w lipcu i sierpniu warto kupić z wyprzedzeniem, zwłaszcza z autem."],
 stay: [["Ateny", "Plaka i Koukaki – pieszo pod Akropol. Okolice Omonii są tańsze, ale mniej przyjemne wieczorem."], ["Santorini", "Oia ma najsłynniejsze widoki i najwyższe ceny. Imerovigli jest spokojniejsze, a Kamari i Perissa mają plaże i niższe ceny."], ["Naxos i Paros", "Tańsze od Santorini, z plażami i dobrymi połączeniami promowymi. Na Naxos nocleg w mieście Chora albo przy plaży Agios Prokopios."]],
 sketchIntro: "Przykład dla Aten we wrześniu.",
 sketch: [["Akropol", "Wejście na Akropol na otwarcie z biletem na godzinę, Muzeum Akropolu, obiad w Place. Wieczór na wzgórzu Filopapposa."], ["Agora i targ", "Starożytna Agora, Monastiraki, targ Varvakios. Po południu Stadion Panatenajski i Ogród Narodowy."], ["Przylądek Sounion lub Egina", "Wycieczka na przylądek z zachodem słońca przy świątyni Posejdona albo rejs na wyspę Egina."]],
 price: EU,
 faq: [["Które wyspy połączyć promem?", "Najprostsze połączenia to Naxos–Paros, Paros–Antiparos i Santorini–Ios. Dobieram wyspy tak, żeby przeprawa trwała 1–2 godziny."], ["Czy na Krecie potrzebne jest auto?", "Tak, jeśli chcesz zobaczyć plaże na zachodzie i wąwozy. Kreta jest duża – z Chanii do Heraklionu jedzie się ok. 2 godziny."], ["Co, jeśli prom zostanie odwołany?", "W planie zostawiam zapas jednego dnia przed lotem powrotnym przy trasach z promami. Podaję też alternatywny przewoźnik lub lot."]]
});

K("chorwacja", { name: "Chorwacja", kw: "Chorwacja", do: "do Chorwacji", loc: "w Chorwacji",
 t: "Chorwacja plan podróży – trasa, ile dni | Asystent w Podróży",
 d: "Chorwacja – plan podróży autem lub samolotem: Istria, Split, Dubrownik, wyspy. Kiedy jechać, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 149 zł.",
 lead: "Chorwacja to kierunek, do którego wiele osób jedzie autem, ale coraz częściej też leci. Plan podróży po Chorwacji układam wzdłuż wybrzeża, z wyspami dobranymi do rozkładu promów.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – mury i dachy starego miasta w Dubrowniku nad Adriatykiem" },
 when: ["Najlepszy czas to czerwiec i wrzesień: ciepłe morze, mniej ludzi niż w szczycie i niższe ceny apartamentów. W lipcu i sierpniu Dubrownik, Split i Hvar są bardzo zatłoczone.", "Maj i październik nadają się na zwiedzanie i parki narodowe, choć morze jest chłodniejsze."],
 d3: "Dubrownik z rejsem na wyspę Lokrum albo Split z Trogirem.",
 d7: "Split jako baza, jedna wyspa (Hvar lub Brač) i park narodowy Krka albo Jeziora Plitwickie w drodze.",
 d14: "Istria, Plitwice, Zadar, Split, wyspy i Dubrownik – trasa z północy na południe autem.",
 get: ["Autem z południa Polski to zwykle jeden długi dzień jazdy lub dwa krótsze z noclegiem po drodze. Chorwackie autostrady są płatne na bramkach, a przejazd przez Czechy, Słowację, Austrię lub Słowenię wymaga winiet – w planie podaję, które są potrzebne na Twojej trasie.", "W sezonie działają bezpośrednie loty z Polski do Splitu, Dubrownika i Zadaru."],
 stay: [["Split", "Stare miasto w Pałacu Dioklecjana jest wygodne, ale głośne. Okolice Bačvic i Meje są spokojniejsze, z plażą blisko."], ["Dubrownik", "Stare miasto jest najdroższe. Lapad i Babin Kuk mają plaże i autobus do centrum w kilkanaście minut."], ["Istria", "Rovinj i Poreč nad morzem, Motovun i Grožnjan w głębi lądu dla spokoju i kuchni z truflami."]],
 sketchIntro: "Przykład dla Splitu w czerwcu.",
 sketch: [["Split", "Pałac Dioklecjana rano, Riva, wzgórze Marjan po południu. Kąpiel na Kašjuni, kolacja na Varošu."], ["Wyspa", "Prom lub katamaran na Hvar albo Brač. Plaża Zlatni Rat na Braču lub stare miasto i twierdza na Hvarze."], ["Krka", "Park narodowy Krka rano, gdy jest najmniej ludzi, a w drodze powrotnej Szybenik z katedrą."]],
 price: EU,
 faq: [["Czy bilety na Jeziora Plitwickie trzeba kupić wcześniej?", "W sezonie tak. Bilety są na konkretną godzinę wejścia i w lipcu oraz sierpniu kończą się z wyprzedzeniem."], ["Auto czy samolot do Chorwacji?", "Auto opłaca się przy 3–4 osobach i dłuższym pobycie. Na tydzień w Dubrowniku czy Splicie samolot oszczędza dwa dni drogi."], ["Jak rezerwować promy na wyspy?", "Przez strony przewoźników. W sezonie z autem warto kupić bilet kilka dni wcześniej. Podaję linki do rozkładów."]]
});

K("wyspy-kanaryjskie", { name: "Wyspy Kanaryjskie", kw: "Wyspy Kanaryjskie", do: "na Wyspy Kanaryjskie", loc: "na Wyspach Kanaryjskich",
 t: "Wyspy Kanaryjskie plan podróży | Asystent w Podróży",
 d: "Wyspy Kanaryjskie – plan podróży: Teneryfa, Gran Canaria, Lanzarote, Fuerteventura. Kiedy jechać, ile dni, gdzie spać. Plan PDF w 24 h, od 149 zł.",
 lead: "Wyspy Kanaryjskie to najczęstszy kierunek na słońce zimą. Każda wyspa jest inna, więc plan podróży na Kanary zaczynam od wyboru wyspy, a dopiero potem od wyboru hotelu.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – wulkan Teide nad chmurami na Teneryfie" },
 when: ["Na Kanarach jest ciepło przez cały rok: zimą zwykle 20–24 °C w dzień, latem 25–30 °C. Woda jest chłodna, ok. 19 °C zimą i 22–23 °C pod koniec lata.", "Zima i święta to najpopularniejszy i najdroższy okres. Na wiosnę i jesień łatwiej o dobre ceny i dostępność."],
 d3: "Teneryfa: Teide, Masca i wybrzeże Los Gigantes. Krótki pobyt dobrze łączy się z bezpośrednim lotem.",
 d7: "Jedna wyspa z autem na kilka dni: Teneryfa, Gran Canaria albo Lanzarote.",
 d14: "Dwie wyspy połączone promem: Teneryfa i La Gomera albo Lanzarote i Fuerteventura.",
 get: ["Z kilku polskich lotnisk latają bezpośrednie połączenia na Teneryfę, Gran Canarię, Lanzarote i Fuerteventurę, najwięcej w sezonie zimowym. Lot trwa ok. 5–6 godzin.", "Między wyspami pływają promy i latają krótkie samoloty lokalnych linii."],
 stay: [["Teneryfa", "Południe (Costa Adeje, Los Cristianos) ma najwięcej słońca i hoteli. Północ (Puerto de la Cruz) jest zieleńsza, chłodniejsza i bardziej hiszpańska."], ["Gran Canaria", "Południe przy Maspalomas na plażę, Las Palmas na miasto i plażę Las Canteras."], ["Lanzarote", "Playa Blanca i Puerto del Carmen to wygodne bazy. Na mniejsze tłumy – Costa Teguise albo północ wyspy."]],
 sketchIntro: "Przykład dla Teneryfy z autem.",
 sketch: [["Teide", "Kolejka linowa na Teide rano, punkt widokowy Roques de García. Na szczyt potrzebne jest bezpłatne pozwolenie rezerwowane z wyprzedzeniem."], ["Masca i Los Gigantes", "Wioska Masca serpentynami, potem klify Los Gigantes i rejs z obserwacją delfinów."], ["Północ", "Las Anaga i szlak przez las wawrzynowy, La Laguna i kolacja w Puerto de la Cruz."]],
 price: EU,
 faq: [["Którą wyspę wybrać?", "Teneryfa – najwięcej do zobaczenia. Lanzarote – krajobrazy wulkaniczne i spokój. Fuerteventura – plaże i wiatr. Gran Canaria – różnorodność i dobre miasto. Opisz w formularzu, czego szukasz."], ["Czy na Kanarach potrzebne jest auto?", "Na zwiedzanie tak. Do hotelu z basenem i plażą obok wystarczy transfer z lotniska."], ["Czy zimą da się kąpać w oceanie?", "Tak, ale woda ma ok. 19 °C. Wiele hoteli ma podgrzewane baseny."]],
 rel: [["Madera – plan podróży", "#/kierunki/madera"], ["Podróż z dziećmi", "#/rodzaje/podroz-z-dziecmi"]]
});

K("islandia", { name: "Islandia", kw: "Islandia", do: "na Islandię", loc: "na Islandii",
 t: "Islandia plan podróży – trasa, ile dni | Asystent w Podróży",
 d: "Islandia – plan podróży: Złoty Krąg, południowe wybrzeże, Ring Road. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 149 zł.",
 lead: "Islandia to wyjazd, który zależy od pogody i długości dnia bardziej niż jakikolwiek inny. Plan podróży po Islandii układam z zapasem na wiatr i zamknięte drogi oraz z noclegami zarezerwowanymi z wyprzedzeniem.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – wodospad Skógafoss na południu Islandii" },
 when: ["Czerwiec–sierpień to długie dni i otwarte drogi, także górskie drogi F, które otwierają się zwykle od końca czerwca. To też najdroższy okres.", "Wrzesień–marzec to szansa na zorzę polarną, ale krótkie dni i ryzyko zamkniętych dróg. Zimą w grudniu jasno jest tylko przez 4–5 godzin."],
 d3: "Reykjavik, Złoty Krąg i południowe wybrzeże do Vík. Przy krótkim pobycie zostaję przy jednej bazie.",
 d7: "Południowe wybrzeże aż do laguny lodowcowej Jökulsárlón i półwysep Snæfellsnes.",
 d14: "Cała Ring Road dookoła wyspy (ok. 1300 km) z noclegami w 6–8 miejscach i fiordami wschodnimi.",
 get: ["Na lotnisko Keflavík latają bezpośrednie połączenia z kilku polskich miast. Lot trwa ok. 4 godzin. Z Keflavík do Reykjaviku jedzie się ok. 45 minut."],
 stay: [["Reykjavik", "Centrum przy Laugavegur i Hallgrímskirkja – pieszo do restauracji. Parking w centrum jest płatny."], ["Południe", "Hella, Vík i okolice Kirkjubæjarklaustur jako bazy na wybrzeże. W sezonie noclegi kończą się z wyprzedzeniem."], ["Północ", "Akureyri i okolice jeziora Mývatn."]],
 sketchIntro: "Przykład na 3 dni latem, z autem.",
 sketch: [["Złoty Krąg", "Park Narodowy Þingvellir, gejzer Strokkur, wodospad Gullfoss. Nocleg w okolicy Selfoss lub Hella."], ["Południowe wybrzeże", "Seljalandsfoss, Skógafoss, plaża Reynisfjara (z daleka od fal), Vík."], ["Powrót i laguna", "Powrót do Reykjaviku, po drodze kąpiel w gorących źródłach. Wieczór w centrum stolicy."]],
 price: EU,
 faq: [["Czy na Islandii potrzebne jest auto 4x4?", "Latem na drogę nr 1 wystarczy zwykłe auto. Na drogi F i zimą potrzebne jest 4x4. Przy wypożyczeniu warto mieć ubezpieczenie od uszkodzeń żwirem."], ["Gdzie sprawdzić warunki na drogach?", "Na oficjalnych stronach z warunkami drogowymi i pogodowymi – w planie podaję linki i zaznaczam odcinki, które warto sprawdzić rano."], ["Kiedy można zobaczyć zorzę?", "Od września do marca, przy bezchmurnym niebie i z dala od świateł miasta. Nie da się jej zagwarantować."]],
 rel: [["Roadtrip – plan trasy", "#/rodzaje/roadtrip"], ["Plan podróży na 2 tygodnie", "#/pakiety/2-tygodnie"]]
});

K("japonia", { name: "Japonia", kw: "Japonia", do: "do Japonii", loc: "w Japonii",
 t: "Japonia plan podróży – trasa, ile dni | Asystent w Podróży",
 d: "Japonia – plan podróży: Tokio, Kioto, Osaka, Hiroszima. Kiedy jechać, ile dni, gdzie spać, czy JR Pass się opłaca. Plan PDF w 24 h, od 349 zł.",
 lead: "Japonia ma świetną kolej, ale też dużo decyzji do podjęcia: które miasta, w jakiej kolejności i czy bilet kolejowy się opłaca. Plan podróży po Japonii układam tak, żeby zmieniać hotel jak najrzadziej.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – czerwone bramy torii w świątyni Fushimi Inari w Kioto" },
 when: ["Wiosna (koniec marca–początek kwietnia, kwitnienie wiśni) i jesień (październik–listopad, kolorowe liście) to najpiękniejsze i najbardziej oblegane okresy. Noclegi w Kioto na sezon sakury warto rezerwować kilka miesięcy wcześniej.", "Unikaj Złotego Tygodnia na przełomie kwietnia i maja – podróżuje wtedy cała Japonia. Czerwiec to pora deszczowa, a lipiec i sierpień są gorące i wilgotne."],
 d3: "Tokio: jedna dzielnica dziennie, bez wyjazdów poza miasto. Trzy dni to minimum, gdy Japonia jest przystankiem w dłuższej podróży.",
 d7: "Tokio i Kioto z jednym dniem w Narze lub Osace. Shinkansen między Tokio a Kioto jedzie ok. 2 godziny 15 minut.",
 d14: "Tokio, Hakone lub Nikko, Kioto, Nara, Osaka, Hiroszima i Miyajima. Możliwy też przystanek w Kanazawie.",
 get: ["LOT lata bezpośrednio z Warszawy do Tokio. Pozostałe opcje to loty z przesiadką, na przykład w Europie Zachodniej lub na Bliskim Wschodzie.", "Polacy mogą wjechać do Japonii turystycznie bez wizy na pobyt do 90 dni. Aktualne zasady warto sprawdzić przed wyjazdem na gov.pl."],
 stay: [["Tokio", "Shinjuku i Shibuya mają najwięcej połączeń, Ueno i Asakusa są tańsze i bliżej lotniska Narita."], ["Kioto", "Okolice dworca są wygodne przy wyjazdach na jeden dzień. Gion i Higashiyama – pieszo do świątyń."], ["Osaka", "Namba i Shinsaibashi przy jedzeniu i życiu nocnym, Umeda przy dworcu."]],
 sketchIntro: "Przykład dla Tokio, pierwsza wizyta.",
 sketch: [["Tradycyjne Tokio", "Świątynia Sensō-ji w Asakusie rano, park Ueno, wieczorem widok z Tokyo Skytree lub Shibuya Sky."], ["Nowoczesne Tokio", "Świątynia Meiji, Harajuku, skrzyżowanie Shibuya. Wieczór w Shinjuku i zaułkach Omoide Yokocho."], ["Ogrody i targ", "Targ Tsukiji, ogrody Hamarikyu, Ginza. Po południu teamLab lub Odaiba."]],
 price: FAR,
 faq: [["Czy JR Pass się opłaca?", "Po podwyżce cen w 2023 roku często nie. Opłaca się przy długich przejazdach, na przykład Tokio–Hiroszima–Tokio w kilka dni. Liczę to dla Twojej trasy i podaję wynik w planie."], ["Czy w Japonii potrzebna jest gotówka?", "Coraz rzadziej, ale w małych restauracjach i świątyniach nadal tak. Do komunikacji wygodna jest karta Suica lub Pasmo w telefonie."], ["Ile kosztuje nocleg w Tokio?", "[UZUPEŁNIJ: orientacyjna cena noclegu za noc w hotelu 3★ w Tokio]."]],
 rel: [["Plan podróży na 2 tygodnie", "#/pakiety/2-tygodnie"], ["Podróż poślubna", "#/podroz-poslubna"]]
});

K("tajlandia", { name: "Tajlandia", kw: "Tajlandia", do: "do Tajlandii", loc: "w Tajlandii",
 t: "Tajlandia plan podróży – kiedy jechać | Asystent w Podróży",
 d: "Tajlandia – plan podróży: Bangkok, Chiang Mai, wyspy Andamanu i Zatoki. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 349 zł.",
 lead: "Tajlandia ma dwa wybrzeża z różnymi porami deszczowymi, więc plan podróży po Tajlandii zaczynam od miesiąca wyjazdu. Od niego zależy, czy jedziesz na Phuket i Krabi, czy na Koh Samui.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – łodzie long-tail przy wapiennych skałach w prowincji Krabi" },
 when: ["Od listopada do lutego jest najsuchiej i najchłodniej w większości kraju. Marzec–maj to upał, a od czerwca do października pora deszczowa, zwykle z krótkimi, intensywnymi opadami.", "Wybrzeże Andamanu (Phuket, Krabi, Koh Lanta) najlepiej odwiedzać od listopada do kwietnia. Zatoka Tajlandzka (Koh Samui, Koh Phangan) ma najwięcej deszczu w październiku–grudniu, za to latem bywa tam dobrze."],
 d3: "Bangkok: świątynie, rzeka i targi. Jako przystanek przed wyspami albo po nich.",
 d7: "Bangkok i jedna wyspa albo Bangkok i Chiang Mai. Przy tygodniu lepiej nie łączyć gór i morza.",
 d14: "Bangkok, Chiang Mai, a potem 5–6 dni na wyspach – z krajowymi lotami między regionami.",
 get: ["Do Bangkoku i na Phuket lecisz z przesiadką, najczęściej na Bliskim Wschodzie lub w Azji. W sezonie zimowym zdarzają się też bezpośrednie loty czarterowe z Polski.", "Zasady wjazdu dla Polaków zmieniały się w ostatnich latach – aktualne informacje sprawdź przed wyjazdem na gov.pl."],
 stay: [["Bangkok", "Okolice linii BTS i MRT przy Sukhumvit oraz nad rzeką. Stare miasto przy Khao San jest tanie, ale daleko od metra."], ["Chiang Mai", "Stare miasto w obrębie fosy – pieszo do świątyń i targów."], ["Wyspy Andamanu", "Krabi (Ao Nang, Railay) przy wycieczkach na wyspy, Koh Lanta na spokój, Phuket – wybieraj plażę, nie miasto."]],
 sketchIntro: "Przykład dla Bangkoku, pierwsza wizyta.",
 sketch: [["Stare miasto", "Wielki Pałac i Wat Pho rano (zakryte ramiona i kolana), prom na drugą stronę rzeki do Wat Arun."], ["Targi i kanały", "Targ Chatuchak (weekend) albo rejs po kanałach Thonburi. Wieczór w Chinatown przy Yaowarat."], ["Nowoczesny Bangkok", "Dom Jima Thompsona, park Lumphini, wieczorem rooftop przy Sukhumvit."]],
 price: FAR,
 faq: [["Na które wyspy jechać w styczniu?", "Na wybrzeże Andamanu: Krabi, Koh Lanta, Phuket, Koh Phi Phi. Pogoda jest wtedy najbardziej stabilna."], ["Jak poruszać się między regionami?", "Krajowymi liniami lotniczymi, nocnym pociągiem z Bangkoku do Chiang Mai lub łodziami i promami między wyspami."], ["Czy Tajlandia nadaje się dla dzieci?", "Tak, zwłaszcza spokojne wyspy jak Koh Lanta. W planie uwzględniam czas przejazdów i upał w środku dnia."]],
 rel: [["Bali – plan podróży", "#/kierunki/bali"], ["Podróż solo", "#/rodzaje/podroz-solo"]]
});

K("bali", { name: "Bali", kw: "Bali", do: "na Bali", loc: "na Bali",
 t: "Bali plan podróży – kiedy jechać | Asystent w Podróży",
 d: "Bali – plan podróży: Ubud, Uluwatu, Nusa Penida, Gili. Kiedy jechać, ile dni, gdzie spać i szkic 3 dni. Plan PDF z linkami w 24 h, od 349 zł.",
 lead: "Bali jest małe na mapie, ale przejazdy przez korki trwają długo. Plan podróży na Bali układam z 2–3 bazami noclegowymi, żeby nie spędzać pół dnia w samochodzie.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – tarasy ryżowe Tegallalang koło Ubud na Bali" },
 when: ["Pora sucha trwa mniej więcej od kwietnia do października i to najlepszy czas na wyjazd. Lipiec i sierpień są najbardziej oblegane.", "Od listopada do marca jest pora deszczowa: ulewy zwykle po południu, wyższa wilgotność, ale też niższe ceny i mniej ludzi."],
 d3: "Ubud z tarasami ryżowymi, świątyniami i wodospadem. Trzy dni to minimum przy przystanku w dłuższej podróży.",
 d7: "Ubud i wybrzeże: Uluwatu, Sanur lub Seminyak. Jeden dzień na Nusa Penida.",
 d14: "Ubud, Sidemen lub północ wyspy, Nusa Penida, Gili lub Lombok i kilka dni na plaży.",
 get: ["Na Bali lecisz z przesiadką, najczęściej w Dosze, Dubaju, Stambule lub Singapurze. Podróż trwa zwykle 18–24 godziny.", "Przy wjeździe Polacy kupują wizę po przylocie lub elektronicznie, a od 2024 roku obowiązuje też opłata turystyczna dla odwiedzających Bali. Aktualne zasady sprawdź na gov.pl."],
 stay: [["Ubud", "Zieleń, kultura i joga. Nocleg poza samym centrum daje widok na pola ryżowe, ale wymaga skutera lub kierowcy."], ["Uluwatu", "Klify, surfing i zachody słońca. Dobre na koniec wyjazdu, blisko lotniska."], ["Sanur", "Spokojne morze i promenada – najlepsza baza dla rodzin i na łódź na Nusa Penida."], ["Seminyak i Canggu", "Kawiarnie, beach cluby, życie nocne. Duży ruch uliczny."]],
 sketchIntro: "Przykład dla okolic Ubud.",
 sketch: [["Ubud", "Tarasy ryżowe Tegallalang o 7:00, przed tłumami. Świątynia Tirta Empul, popołudnie w centrum i Las Małp."], ["Wschód wyspy", "Świątynia Lempuyang (wcześnie rano, kolejki do zdjęć), pałac wodny Tirta Gangga, dolina Sidemen."], ["Wodospady", "Tegenungan lub Tibumana, warsztaty gotowania, wieczorem przedstawienie tańca kecak."]],
 price: FAR,
 faq: [["Jak poruszać się po Bali?", "Najwygodniej z kierowcą wynajętym na dzień lub przez aplikację. Skuter tylko z międzynarodowym prawem jazdy na motocykl i ubezpieczeniem."], ["Czy Nusa Penida da się zobaczyć w jeden dzień?", "Tak, ale to długi dzień z dużą ilością jazdy po złych drogach. Przy dłuższym wyjeździe proponuję tam 1–2 noclegi."], ["Bali czy Tajlandia?", "Bali to bardziej kultura, pola ryżowe i jedna wyspa z wycieczkami. Tajlandia – więcej plaż i łatwiejsze przejazdy między regionami."]],
 rel: [["Podróż poślubna", "#/podroz-poslubna"], ["Tajlandia – plan podróży", "#/kierunki/tajlandia"]]
});

K("malediwy", { name: "Malediwy", kw: "Malediwy", do: "na Malediwy", loc: "na Malediwach",
 t: "Malediwy plan podróży – kiedy jechać | Asystent w Podróży",
 d: "Malediwy – plan podróży: kiedy jechać, resort czy lokalna wyspa, transfer wodnosamolotem, ile dni. Plan PDF z linkami w 24 h, od 349 zł za wyjazd.",
 lead: "Na Malediwach najważniejsze decyzje zapadają przed wyjazdem: resort czy lokalna wyspa, który atol i jak dotrzeć z lotniska. Plan podróży na Malediwy pomaga je podjąć, zanim zapłacisz za willę.",
 img: { id: "tropical", alt: "Tropikalna zatoka z turkusową wodą – inspiracja na wyjazd na Malediwy" },
 when: ["Od listopada do kwietnia trwa pora sucha z najspokojniejszym morzem i najwyższymi cenami, zwłaszcza w okolicy świąt i Nowego Roku.", "Od maja do października więcej pada i częściej wieje, ale ceny resortów są niższe. Deszcz zwykle nie trwa cały dzień."],
 d3: "Za krótko. Sama podróż w jedną stronę zajmuje kilkanaście godzin, a transfer do resortu kolejne godziny.",
 d7: "Minimum na jeden resort lub jedną lokalną wyspę.",
 d14: "Dwa resorty albo połączenie Malediwów z Dubajem lub Sri Lanką.",
 get: ["Na lotnisko w Male lecisz z przesiadką, najczęściej w Dubaju, Dosze lub Stambule. Zimą zdarzają się też loty czarterowe z Polski.", "Z lotniska do resortu płyniesz łodzią motorową, lecisz wodnosamolotem albo krajowym lotem z łodzią. Wodnosamoloty latają tylko w dzień, więc przy wieczornym przylocie potrzebny bywa nocleg w Male."],
 stay: [["Resort na prywatnej wyspie", "Jedna wyspa, jeden hotel, zwykle pakiet wyżywienia. Najwięcej prywatności, najwyższa cena."], ["Lokalna wyspa z guesthouse", "Tańsza opcja, na przykład Maafushi lub Dhigurah. Obowiązują lokalne zasady: alkohol niedostępny, na plaży publicznej strój zakrywający, na wydzielonej plaży turystycznej – zwykły."], ["Atol", "Bliskie atole Male – krótki transfer łodzią. Dalsze atole, na przykład Baa lub Ari – lepsze rafy i rekiny wielorybie, ale transfer wodnosamolotem."]],
 sketchIntro: "Przykład pierwszych 3 dni w resorcie.",
 sketch: [["Przylot i transfer", "Lot do Male, transfer do resortu, odpoczynek. Bez planów – po nocnym locie to najlepsze."], ["Rafa", "Snorkeling na rafie domowej przy przypływie, po południu rejs z obserwacją delfinów o zachodzie."], ["Wycieczka", "Wyprawa łodzią do miejsca żerowania płaszczek manta lub rekinów wielorybich (zależnie od atolu i sezonu)."]],
 price: FAR,
 faq: [["Resort czy lokalna wyspa?", "Resort, jeśli liczy się spokój, prywatność i alkohol do kolacji. Lokalna wyspa, jeśli chcesz zobaczyć Malediwy w niższym budżecie."], ["Jaki pakiet wyżywienia wybrać?", "W resortach jedzenie jest drogie, a wyjście poza wyspę niemożliwe. Najczęściej opłaca się HB lub all inclusive – liczę to w planie."], ["Ile dni na Malediwach?", "Minimum 7, optymalnie 9–10. Krótszy pobyt nie równoważy długiej podróży."]],
 rel: [["Podróż poślubna", "#/podroz-poslubna"], ["Mauritius – plan podróży", "#/kierunki/mauritius"]]
});

K("mauritius", { name: "Mauritius", kw: "Mauritius", do: "na Mauritius", loc: "na Mauritiusie",
 t: "Mauritius plan podróży – co zobaczyć | Asystent w Podróży",
 d: "Mauritius – plan podróży: plaże, Chamarel, Le Morne, Black River Gorges. Kiedy jechać, ile dni, gdzie spać, szkic 3 dni. Plan PDF w 24 h, od 349 zł.",
 lead: "Mauritius łączy plaże z wnętrzem wyspy, w którym są wodospady i park narodowy. Plan podróży na Mauritius układam z autem na kilka dni i bazą dobraną do pory roku i wiatru.",
 img: { alt: "[UZUPEŁNIJ: zdjęcie] – góra Le Morne Brabant nad laguną na Mauritiusie" },
 when: ["Od maja do grudnia jest suchszy i chłodniejszy okres (to zima na półkuli południowej), zwykle 23–27 °C w dzień. Październik i listopad to dobre miesiące na plażę i zwiedzanie.", "Od stycznia do marca jest gorąco, wilgotno i istnieje ryzyko cyklonów. Ceny bywają wtedy niższe."],
 d3: "Za krótko na sam Mauritius przy tak długiej podróży – sprawdzi się tylko jako przedłużenie wyjazdu, na przykład do Dubaju.",
 d7: "Jedna baza na wybrzeżu i 2–3 dni z autem na wnętrze wyspy i południe.",
 d14: "Dwie bazy (na przykład zachód i wschód) albo Mauritius z wyspą Reunion lub z Dubajem.",
 get: ["Na Mauritius lecisz z przesiadką, najczęściej w Dubaju, Paryżu lub Stambule. Lot z przesiadką trwa zwykle kilkanaście godzin."],
 stay: [["Zachód – Flic en Flac, Le Morne", "Zachody słońca, spokojna woda zimą i kitesurfing przy Le Morne."], ["Północ – Grand Baie", "Najwięcej restauracji i wycieczek, dobra baza dla rodzin."], ["Wschód – Belle Mare", "Długie plaże i luksusowe resorty. Od czerwca do sierpnia wieje tam więcej."]],
 sketchIntro: "Przykład na 3 dni z autem.",
 sketch: [["Południowy zachód", "Chamarel z ziemią siedmiu kolorów i wodospadem, Park Narodowy Black River Gorges, zachód słońca przy Le Morne."], ["Laguna", "Rejs katamaranem na Île aux Cerfs albo snorkeling w Blue Bay."], ["Północ i stolica", "Targ w Port Louis, ogród botaniczny w Pamplemousses, kolacja w Grand Baie."]],
 price: FAR,
 faq: [["Czy na Mauritiusie potrzebne jest auto?", "Na zwiedzanie tak. Ruch jest lewostronny. Alternatywą jest kierowca na wybrane dni."], ["Mauritius czy Malediwy?", "Mauritius – plaże i zwiedzanie. Malediwy – jedna wyspa, rafa i spokój. Mauritius zwykle wychodzi taniej przy tym samym standardzie."], ["Którą stronę wyspy wybrać zimą?", "W miesiącach od czerwca do sierpnia częściej wybieram zachód lub północ, bo na wschodzie mocniej wieje."]],
 rel: [["Podróż poślubna", "#/podroz-poslubna"], ["Malediwy – plan podróży", "#/kierunki/malediwy"]]
});
var FQ={"hiszpania":[["Ile dni na Andaluzję?","Na Sewillę, Granadę, Kordobę i Malagę – minimum 7 dni. Z Rondą i białymi miasteczkami lepiej 9–10 dni. Przy krótszym wyjeździe wybieram dwa miasta, a resztę zostawiam na następny raz."],["Barcelona czy Madryt na pierwszy city break?","Barcelona, jeśli chcesz połączyć zwiedzanie z plażą i architekturą Gaudiego. Madryt, jeśli bardziej interesują Cię muzea, jedzenie i wycieczki do Toledo czy Segowii."]],"portugalia":[["Lizbona czy Porto na pierwszy raz?","Lizbona ma więcej do zobaczenia i lepsze połączenia z resztą kraju. Porto jest mniejsze, spokojniejsze i dobrze łączy się z doliną Duero. Na tydzień można zobaczyć oba miasta pociągiem."],["Kiedy jest najcieplej w Algarve?","Od czerwca do września, z temperaturami powietrza zwykle powyżej 25 °C. Woda nawet wtedy rzadko przekracza 21–22 °C."]],"madera":[["Czy na Maderze są plaże?","Niewiele i głównie kamieniste. Plaża piaszczysta jest w Calhecie i na sąsiedniej wyspie Porto Santo. Jeśli plaża jest dla Ciebie najważniejsza, zaproponuję połączenie z Porto Santo albo inny kierunek."],["Ile kosztuje wynajem auta na Maderze?","[UZUPEŁNIJ: orientacyjna cena wynajmu auta na dzień w sezonie i poza nim]."]],"grecja":[["Santorini czy Naxos?","Santorini, jeśli najważniejsze są widoki i zachody słońca, a budżet jest wyższy. Naxos, jeśli chcesz plaż, dobrej kuchni i niższych cen. Często proponuję połączenie: kilka nocy na Naxos i 1–2 na Santorini."],["Czy Grecja nadaje się na city break?","Tak, Ateny. Na trzy dni wystarczą Akropol, muzea i jednodniowy wyjazd na przylądek Sounion lub wyspę Egina."]],"chorwacja":[["Ile dni na Chorwację autem?","Przy dojeździe z Polski minimum 9–10 dni, żeby dwa dni drogi nie zjadły połowy urlopu. Przy krótszym wyjeździe lepszy jest samolot do Splitu lub Dubrownika."],["Gdzie w Chorwacji są piaszczyste plaże?","Niewiele – między innymi na wyspie Rab i w okolicy Ninu. Większość plaż jest żwirowa lub kamienista, a woda bardzo przejrzysta."]],"wyspy-kanaryjskie":[["Czy Wyspy Kanaryjskie nadają się na święta?","Tak, to jeden z najpopularniejszych kierunków na Boże Narodzenie i Nowy Rok. Loty i hotele w tym czasie warto rezerwować kilka miesięcy wcześniej."],["Czy z dziećmi lepsza jest Teneryfa czy Gran Canaria?","Obie się sprawdzają. Na Teneryfie jest więcej atrakcji dla dzieci, na Gran Canarii – długie piaszczyste plaże przy Maspalomas."]],"islandia":[["Czy Islandia jest droga?","Tak, ceny noclegów, jedzenia i wynajmu auta są wysokie. Budżet obniżają noclegi z kuchnią, zakupy w supermarketach i kąpiele w lokalnych basenach zamiast znanych lagun."],["Ile dni na Islandię zimą?","5–7 dni z bazą w Reykjaviku lub na południu. Zimą nie planuję Ring Road – krótkie dni i pogoda utrudniają jazdę."],["Czy na Islandię można polecieć na weekend?","Tak, ale zobaczysz tylko Reykjavik i Złoty Krąg. Na południowe wybrzeże potrzebny jest dodatkowy dzień."]],"japonia":[["Ile dni na Japonię na pierwszy raz?","10–14 dni. Tydzień wystarczy na Tokio i Kioto, ale przy dłuższym locie lepiej dodać Hakone, Narę lub Hiroszimę."],["Czy w Japonii trudno się porozumieć?","W dużych miastach napisy na dworcach są także po angielsku. W małych restauracjach pomagają tłumacz w telefonie i menu ze zdjęciami."]],"tajlandia":[["Czy Tajlandia jest tania?","Noclegi, jedzenie i transport lokalny są tanie w porównaniu z Europą. Najdroższy jest lot. W planie podaję koszt całości, żeby łatwo porównać z innymi kierunkami."],["Ile dni na Tajlandię?","Minimum 10 dni przy połączeniu Bangkoku z wyspami. Z Chiang Mai na północy – 14 dni."]],"bali":[["Czy Bali nadaje się dla rodzin z dziećmi?","Tak. Najlepsze bazy dla rodzin to Sanur i Nusa Dua – spokojne morze i krótsze przejazdy. Ubud zostawiam na 2–3 noce."],["Ile dni na Bali?","Minimum 10 dni, bo sama podróż zajmuje prawie dobę w każdą stronę. Z wyspami Gili lub Nusa Penida – 14 dni."]],"malediwy":[["Czy na Malediwach jest co robić poza plażą?","Głównie pod wodą: snorkeling, nurkowanie, rejsy z delfinami. Na lokalnych wyspach można też poznać codzienne życie mieszkańców. Zwiedzania w europejskim sensie nie ma."],["Czy Malediwy da się połączyć z innym krajem?","Tak, najczęściej z Dubajem lub Sri Lanką. Sprawdzam, czy postój w mieście przesiadkowym nie podnosi ceny biletu."]],"mauritius":[["Ile dni na Mauritius?","Minimum 9–10 dni. Krótszy pobyt nie równoważy długiego lotu z przesiadką."],["Czy Mauritius nadaje się na podróż poślubną?","Tak. Łączy plaże i resorty z kilkoma dniami zwiedzania wyspy. Często proponuję połączenie z Dubajem na początku lub końcu."],["Czy na Mauritiusie można nurkować?","Tak, między innymi przy Blue Bay i na północy wyspy. W planie podaję centra nurkowe z certyfikatem."]]};
Object.keys(FQ).forEach(function(s){ var p=window.AWP_PAGES['kierunki/'+s]; if(p)p.faq=p.faq.concat(FQ[s]); });
Object.keys(EX).forEach(function(s){ var p=window.AWP_PAGES['kierunki/'+s]; if(p)p.b.splice(5,0,EX[s]); });
})();
