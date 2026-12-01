(function(){
window.AWP_PAGES = window.AWP_PAGES || {};
var R = function(slug, o){ o.crumb = [["Rodzaje wyjazdów", "#/rodzaje"]]; o.rel = (o.rel || []).concat([["Cennik", "#/cennik"], ["Kierunki", "#/kierunki"]]); window.AWP_PAGES["rodzaje/" + slug] = o; };

R("podroz-z-dziecmi", {
 t: "Podróż z dziećmi – plan wyjazdu | Asystent w Podróży",
 d: "Podróż z dziećmi – plan wyjazdu dopasowany do wieku dzieci: loty w dobrych godzinach, pokoje rodzinne, krótkie przejazdy. PDF w 24 h, od 149 zł.",
 kw: "podróż z dziećmi plan", kw2: "wakacje z dziećmi plan; gdzie z dziećmi za granicę",
 h1: "Podróż z dziećmi – plan wyjazdu dla rodziny",
 lead: "Plan podróży z dziećmi układam pod rytm dnia rodziny: drzemki, posiłki i krótsze przejazdy. Dostajesz loty w rozsądnych godzinach, noclegi z pokojem rodzinnym i atrakcje, które dzieci naprawdę zainteresują.",
 self: "Podróż z dziećmi",
 cta: ["Zamów plan wyjazdu z dziećmi", "#zamow"],
 img: { id: "manarola", alt: "Nadmorskie miasteczko Manarola – przykład kierunku na wyjazd z dziećmi" },
 b: [
  { h2: "Na co zwracam uwagę przy planie z dziećmi", ul: ["Godziny lotów – unikam wylotów przed 6:00 i przylotów po 23:00, jeśli jest wybór.", "Noclegi z pokojem rodzinnym, łóżeczkiem lub dostawką, a przy dłuższym pobycie – z kuchnią i pralką.", "Przejazdy do 2–3 godzin dziennie, z przerwami.", "Atrakcje z biletami rodzinnymi i miejscami do odpoczynku w cieniu.", "Plażę z łagodnym wejściem do wody i blisko noclegu."] },
  { h2: "Wakacje z dziećmi – kierunki", h3: [
    { h: "Dla małych dzieci (0–5 lat)", p: ["Krótki lot, jedna baza, ciepło bez upału: Wyspy Kanaryjskie, Kreta, Algarve w czerwcu lub wrześniu."] },
    { h: "Dla dzieci w wieku szkolnym", p: ["Więcej zwiedzania: Rzym z Koloseum, Barcelona z akwarium i parkami, Islandia z wodospadami i gorącymi źródłami."] } ],
    links: [["Wyspy Kanaryjskie", "#/kierunki/wyspy-kanaryjskie"], ["Grecja", "#/kierunki/grecja"], ["Portugalia", "#/kierunki/portugalia"]] },
  { h2: "Jaki zakres wybrać", p: ["Przy jednej bazie i plaży zwykle wystarczy Lot + nocleg + propozycje. Pełny plan dzień po dniu przydaje się przy zwiedzaniu z dziećmi, bo liczę czas dojścia, przerwy i godziny posiłków."] },
  { h2: "Przykład: Kreta z dwójką dzieci, 7 dni", p: ["Lot bezpośredni w ciągu dnia, hotel z pokojem rodzinnym i płytkim basenem na zachód od Chanii. Dzień zwiedzania Chanii rano, laguna Balos łodzią zamiast trudnego zejścia z parkingu, akwarium w Heraklionie na dzień z wiatrem."] }
 ],
 faq: [["Czy uwzględniasz wózek?", "Tak. Napisz o nim w uwagach – sprawdzam schody, nawierzchnię i dostępność komunikacji."], ["Czy cena zależy od liczby dzieci?", "Nie. Cena dotyczy całego wyjazdu do 4 osób, w tym dzieci. Przy większej rodzinie przygotowuję indywidualną wycenę."], ["Czy planujesz wyjazdy z psem?", "Tak. Sprawdzam zasady przewozu w samolocie lub promie, noclegi przyjazne zwierzętom i wymagania weterynaryjne kraju docelowego."]]
});

R("roadtrip", {
 t: "Roadtrip – plan trasy samochodem | Asystent w Podróży",
 d: "Roadtrip – plan trasy samochodem: odcinki dzienne, noclegi po drodze, wynajem auta, parkingi i opłaty. Plan PDF z linkami w 24 h, od 249 zł za wyjazd.",
 kw: "roadtrip plan trasy", kw2: "podróż samochodem plan trasy; objazdówka autem plan",
 h1: "Roadtrip – plan trasy samochodem",
 lead: "Plan trasy na roadtrip przygotowuję tak, żeby dzienny odcinek dało się przejechać bez pośpiechu i z przerwami na to, po co jedziesz. Dostajesz trasę dzień po dniu, noclegi po drodze i informacje o opłatach drogowych.",
 self: "Roadtrip",
 cta: ["Zamów plan trasy", "#zamow"],
 img: { id: "tuscany", alt: "Kręta droga wśród wzgórz Toskanii – przykład trasy na roadtrip" },
 b: [
  { h2: "Co zawiera plan roadtripu", ul: ["Trasę podzieloną na dni, z kilometrami i realnym czasem jazdy.", "Noclegi z parkingiem albo informacją, gdzie zaparkować.", "Opłaty: winiety, bramki, strefy wjazdu do centrów miast.", "Postoje: punkty widokowe, krótkie szlaki, miejsca na obiad.", "Wynajem auta z porównaniem opcji i zwrot w innym miejscu, jeśli się opłaca."] },
  { h2: "Ile kilometrów dziennie", p: ["Przy zwiedzaniu po drodze planuję zwykle 150–250 km dziennie. Przy samej jeździe z punktu do punktu – więcej, ale nie codziennie. Co 3–4 dni proponuję dzień bez dłuższej jazdy."] },
  { h2: "Popularne trasy", h3: [
    { h: "Islandia – Ring Road", p: ["Ok. 1300 km dookoła wyspy, 10–14 dni."] },
    { h: "Andaluzja", p: ["Malaga, Ronda, białe miasteczka, Sewilla, Kordoba, Granada – 8–10 dni."] },
    { h: "Toskania i Umbria", p: ["Siena, Val d’Orcia, Montepulciano, Asyż – 7–9 dni z 2 bazami."] } ],
    links: [["Islandia – plan podróży", "#/kierunki/islandia"], ["Hiszpania", "#/kierunki/hiszpania"], ["Włochy", "#/kierunki/wlochy"]] }
 ],
 faq: [["Czy zaplanujesz roadtrip własnym autem z Polski?", "Tak. Liczę wtedy także dojazd, winiety w krajach tranzytowych i nocleg po drodze."], ["Który pakiet wybrać?", "Przy trasie dłuższej niż 8 dni – Dłuższa podróż (9–14 dni). Najlepiej w zakresie Pełny plan dzień po dniu."]],
 rel: [["Plan podróży na 2 tygodnie", "#/pakiety/2-tygodnie"]]
});

R("podroz-solo", {
 t: "Podróż solo – plan wyjazdu w pojedynkę | Asystent w Podróży",
 d: "Podróż solo – plan wyjazdu dla jednej osoby: bezpieczne dzielnice, noclegi z dobrą komunikacją, transport po zmroku. Plan PDF w 24 h, od 149 zł.",
 kw: "podróż solo plan", kw2: "wyjazd samemu plan; podróż w pojedynkę",
 h1: "Podróż solo – plan wyjazdu w pojedynkę",
 lead: "Plan podróży solo układam z myślą o jednej osobie: noclegi w dobrze skomunikowanych dzielnicach, powrót do hotelu bez długich spacerów po zmroku i miejsca, w których łatwo zjeść samemu.",
 self: "Podróż solo",
 cta: ["Zamów plan podróży solo", "#zamow"],
 img: { id: "cliffbay", alt: "Zatoka wśród klifów – inspiracja na podróż solo" },
 b: [
  { h2: "Na co zwracam uwagę przy podróży solo", ul: ["Nocleg blisko metra lub dworca, w dzielnicy, która jest ruchliwa także wieczorem.", "Przyloty w ciągu dnia, a jeśli wieczorem – transfer zamiast komunikacji z przesiadkami.", "Wycieczki grupowe na dzień, gdy chcesz poznać ludzi albo pojechać tam, gdzie trudno dotrzeć samemu.", "Restauracje z barem lub wspólnym stołem.", "Informacje o lokalnych numerach alarmowych i najbliższej placówce RP."] },
  { h2: "Kierunki na pierwszą podróż solo", p: ["Lizbona, Porto, Madera, Japonia i Islandia to kierunki, w których łatwo się poruszać i zwykle czuje się bezpiecznie. Przy dalszych wyjazdach dobrze sprawdza się Tajlandia z hostelami i wycieczkami grupowymi."],
    links: [["Japonia", "#/kierunki/japonia"], ["Madera", "#/kierunki/madera"], ["Tajlandia", "#/kierunki/tajlandia"]] },
  { h2: "Ile to kosztuje", p: ["Cena planu jest taka sama dla jednej osoby, jak dla czterech. Przy podróży solo najczęściej wybierany jest City break w zakresie Pełny plan dzień po dniu (349 zł) albo tydzień w zakresie Lot + nocleg + propozycje (449 zł)."] }
 ],
 faq: [["Czy cena planu jest niższa dla jednej osoby?", "Nie. Cena dotyczy wyjazdu, a ilość pracy przy planie jest podobna."], ["Czy pomożesz z noclegiem w hostelu?", "Tak. Napisz w uwagach, czy wolisz pokój wieloosobowy, czy prywatny pokój w hostelu."]]
});

R("dlugi-weekend", {
 t: "Długi weekend – gdzie jechać i plan | Asystent w Podróży",
 d: "Długi weekend – gdzie jechać na 3–4 dni z Polski i jak go zaplanować: loty, nocleg, plan zwiedzania. Plan city breaku w 24 h, od 149 zł za wyjazd.",
 kw: "długi weekend gdzie", kw2: "gdzie na długi weekend; plan na długi weekend",
 h1: "Długi weekend – gdzie jechać i jak go zaplanować",
 lead: "Na długi weekend najlepiej wybrać kierunek z bezpośrednim lotem do 3 godzin i nocleg blisko centrum. Plan długiego weekendu przygotowuję w pakiecie City break, od 149 zł za cały wyjazd.",
 self: "Długi weekend",
 cta: ["Zamów plan na długi weekend", "#zamow/city/full"],
 img: { id: "venice", alt: "Canal Grande w Wenecji – kierunek na długi weekend" },
 b: [
  { h2: "Gdzie na długi weekend", h3: [
    { h: "Wiosną", p: ["Rzym, Lizbona, Barcelona, Sewilla – zanim zrobi się gorąco."] },
    { h: "Latem", p: ["Wybrzeże Chorwacji, Malta, Kopenhaga, Islandia w krótkiej wersji."] },
    { h: "Jesienią", p: ["Porto, Neapol, Ateny, Madera – nadal ciepło, mniej ludzi."] },
    { h: "Zimą", p: ["Teneryfa i Gran Canaria na słońce, Wiedeń i Praga na jarmarki."] } ] },
  { h2: "Jak zaplanować długi weekend", ul: ["Lot w piątek rano lub w czwartek wieczorem, powrót w niedzielę wieczorem lub w poniedziałek.", "Nocleg pieszo od głównych miejsc – oszczędzasz czas na dojazdy.", "Bilety na najważniejsze atrakcje z godziną wejścia.", "Jedna główna rzecz na dzień i czas wolny."] },
  { h2: "Terminy długich weekendów", p: ["[UZUPEŁNIJ: lista długich weekendów w nadchodzącym roku – do aktualizacji co roku]."] }
 ],
 faq: [["Kiedy zamówić plan na długi weekend?", "Najlepiej 6–8 tygodni przed wyjazdem. Na majówkę i długi weekend czerwcowy loty drożeją szybko."], ["Czy 3 dni to dużo czasu?", "Na jedno miasto wystarczy. Dwa miasta proponuję tylko, gdy są blisko siebie."]],
 rel: [["Plan city breaku", "#/pakiety/city-break"]]
});

R("tani-wyjazd", {
 t: "Tani wyjazd – plan w niskim budżecie | Asystent w Podróży",
 d: "Tani wyjazd – plan podróży w niskim budżecie: tanie loty, noclegi z kuchnią, darmowe atrakcje i transport lokalny. Plan PDF w 24 h, od 149 zł.",
 kw: "tani wyjazd plan", kw2: "tanie wakacje plan; wyjazd za granicę w niskim budżecie",
 h1: "Tani wyjazd – plan podróży w niskim budżecie",
 lead: "Plan taniego wyjazdu zaczynam od budżetu, który podajesz w formularzu, a nie od kierunku. Szukam tanich lotów w elastycznych datach, noclegów z kuchnią i atrakcji, za które nie trzeba płacić.",
 self: "Tani wyjazd",
 cta: ["Zamów plan taniego wyjazdu", "#zamow/week/flight"],
 img: { id: "seashore", alt: "Wybrzeże morskie – inspiracja na tani wyjazd" },
 b: [
  { h2: "Jak obniżam koszt wyjazdu", ul: ["Elastyczne daty – przesunięcie wylotu o dzień często zmienia cenę biletu.", "Tanie linie z bagażem dopasowanym do potrzeb, bez zbędnych dopłat.", "Nocleg z kuchnią albo w dzielnicy obok centrum.", "Bilety okresowe na komunikację i karty miejskie, jeśli się opłacają.", "Darmowe muzea w wybrane dni, punkty widokowe, szlaki i plaże."] },
  { h2: "Który zakres wybrać", p: ["Najtańszy jest Lot + nocleg: od 149 zł za city break i 249 zł za tydzień. Przy ograniczonym budżecie warto jednak rozważyć Lot + nocleg + propozycje – lista darmowych i tanich atrakcji zwykle zwraca różnicę."] },
  { h2: "Kierunki na tani wyjazd", p: ["Poza sezonem: Portugalia, Grecja, Wyspy Kanaryjskie zimą (bez świąt). Dalej: Tajlandia, gdzie noclegi i jedzenie są tanie, choć lot kosztuje więcej."],
    links: [["Portugalia", "#/kierunki/portugalia"], ["Grecja", "#/kierunki/grecja"], ["Tajlandia", "#/kierunki/tajlandia"]] }
 ],
 faq: [["Czy plan za 149 zł się opłaca przy tanim wyjeździe?", "Zależy od wyjazdu. Jeśli dzięki elastycznym datom i lepszemu noclegowi oszczędzasz więcej niż koszt planu, tak. Jeśli masz już tanie loty, wybierz Sprawdzenie Twojego planu za 79 zł."], ["Jak podać budżet?", "W kroku 2 formularza ustawiasz orientacyjny budżet na cały wyjazd. Planuję tak, żeby się w nim zmieścić."]],
 rel: [["Sprawdzenie planu", "#/pakiety/sprawdzenie-planu"]]
});
})();
