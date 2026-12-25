# Kong Sztrong RPG · Projekt gry

**GDD 1.0 · 25 grudnia 2026 · do akceptacji**

[Projekt techniczny i plan dostaw](TDD.md) · iPhone w pionie · PL · gra jednoosobowa offline

## 1. Obietnica gry

Pod olbrzymim drzewem bije kamienne serce wyspy. Osiem klanów wyrwało z niego po jednym żebrze, by zatrzymać czas we własnej krainie. Młody goryl nosi na nadgarstku ostatni żywy korzeń. Po zwycięstwie może oddać żebro wyspie albo zostawić je w świątyni klanu. Wybór zmienia obóz, dialogi i finałową mozaikę. Obie ścieżki dają równe nagrody.

**Trzy decyzje gracza** kierują projektem. Jak zaplanować aktywność w swoim rytmie? Który zestaw przygotować pod następną walkę? Czy w tej turze warto wydać ostatnią staminę na przełamanie? Dziennik działa niezależnie od kampanii, a każdą walkę można ponowić bez kolejnego treningu.

### Pierwsze dziesięć minut

1. Wybierz imię i wygląd blizny. Pomiń plan i wszystkie zgody lub wybierz dowolny cel tygodnia. Obóz jest dostępny od razu.
2. Przy przewróconym pniu młody Kong spotyka Łuskowca. Pierwsze trzy intencje uczą uderzenia, bloku i uniku. Porażka daje podpowiedź i bezpłatną próbę.
3. Z łusek wykuj osłony dłoni. Obróć podgląd między ujęciem z przodu i z boku. Zobacz, jak zmieni się przeżywalność.
4. Zapisz realną aktywność, jeśli się odbyła. Po 30 minutach spaceru ekran pokaże 60 XP, 3 punkty szlaku i postęp w kierunku poziomu 2. Bez wpisu można polować, ćwiczyć i obejrzeć trop pierwszego bossa.
5. Otwórz arenę Pożeracza. Widzisz jego słabość, nagrodę i sugerowany poziom. Pierwszy rozdział nie ma blokady poziomu.

**Rytm późniejszy.** Kilkanaście sekund na wpis, 1–2 min na potyczkę, 3–6 min na bossa. Wyprawa ma trzy ręcznie wybierane spotkania i ognisko zapisujące stan. Powrót po miesiącu pokazuje ostatnią decyzję i trening do wznowienia. Nie ma produkcji w tle, kosztu wejścia, paliwa z kroków, utraty serii ani zegara wywierającego presję.

## 2. Rozwój fizyczny

Tylko zatwierdzone aktywności podnoszą poziom. Gra przechowuje oddzielnie XP fizyczne, biegłość bojową, materiały i odkrycia. Wygrana, czas offline, otwarcie aplikacji, rekord ciężaru i deklaracja odpoczynku dają **zero XP fizycznego**.

### Reguła naliczania v1

- Po usunięciu powtórek licz rzeczywiste sekundy unii przedziałów. Dla każdej minuty należy się ta sama wartość niezależnie od tempa, sportu i poziomu. Długość treningu siłowego obejmuje zwykłe przerwy między seriami, pomija ręcznie wstrzymaną sesję.
- Pierwsze 30 min w dniu daje 2 XP/min, kolejne 30 daje 1, kolejne 30 daje 0,5. Powyżej 90 min pozostaje pełen wpis w dzienniku. Maksimum dzienne wynosi 105 XP. Sumuj dokładnie, zaokrąglaj w dół raz na dzień.
- Gdy dostępne są tylko kroki, dzienny agregat daje do 60 XP w przeliczeniu 1 XP za 100 kroków. Wybierz większą wartość z czasu i kroków, bez dodawania. To przelicznik gry. Dystans samodzielnie zasila mapę. Przy braku kroków lub dystansu pełna ścieżka rozwoju pozostaje dostępna.
- Trzeci różny dzień z co najmniej 1 XP w tygodniu daje raz 15 XP regularności. Tydzień od poniedziałku, maksymalnie 540 XP łącznie. Pułap działa także przy imporcie. Nadwyżka pozostaje w historii. Nie pokazuj licznika „brakuje do limitu”.
- Punkty szlaku dziennie to największa z liczb pełnych odcinków po 10 min, 1 km lub 1000 kroków, maksymalnie 6. Każdy sport otwiera tę samą mapę. Punkty są trwałym wynikiem odkrywania, nie wydaje się ich. Każdy sekret ma również alternatywną zagadkę bojową.
- Przed pierwszym importem wybór „tylko historia” lub „zalicz również ostatnie 14 dni”. Granicę początkową zapisujemy raz dla wszystkich źródeł, w tym ręcznych. Późniejsze zaległe treningi od tej granicy są zawsze kwalifikowane, także po wielomiesięcznym rejsie. Wcześniejsza historia służy do porównań i rekordów.
- Przykład kontroli. Siłownia 10.00–10.45 i zegarek 10.05–10.50 po potwierdzeniu wspólnej sesji z zakresem 10.00–10.50 to 50 min i 80 XP. Przy 8000 kroków dalej 80 XP. Drugi import daje 0 dodatkowych XP. Korekta końca na 10.40 bez danych krokowych daje 70 XP. Zasady korekty i czasu opisuje TDD.

### Krzywa i rok gry

Próg poziomu L wynosi **zaokrąglone w górę 70n + 1,5n²**, gdzie n = L − 1. Poziom to najwyższy osiągnięty próg do 120. Przykładowe progi wynoszą 0, 72, 752, 2544, 5012 i 29 572 XP dla poziomów 1, 2, 10, 25, 40 i 120. Nadwyżkę na 120 widać w historii, bez automatycznego prestiżu.

| Przykładowy tydzień | XP/tydz. | 13 tyg. · XP / poz. | 26 tyg. · XP / poz. | 52 tyg. · XP / poz. |
|---|---:|---:|---:|---:|
| 2 dni po 30 min |120|1560 / 17|3120 / 28|6240 / 46|
| 3 dni po 30 min |195|2535 / 24|5070 / 40|10 140 / 63|
| 4 dni po 60 min |375|4875 / 39|9750 / 61|19 500 / 94|
| 5 dni po 60 min |465|6045 / 45|12 090 / 70|24 180 / 106|
| Pułap matematyczny |540|7020 / 49|14 040 / 77|28 080 / 116|

To projekcja bez importu wstecznego, a nie zalecenie treningowe. Przy pułapie potrzeba 55 tygodni do 120, przy 465 XP około 64. Cztery tygodnie odpoczynku przy 375 XP dają 18 000 XP po roku i poziom 89. Cel dla 4 dni to odblokowanie finałowej krainy w pierwszym roku. Po 4 i 12 tygodniach prób mierzymy czas do pierwszej ewolucji, odsetek rezygnacji przy bossach i różnicę między sportami. Gdy lżejsze profile stoją w miejscu, obniżamy progi fabuły lub dajemy wariant taktyczny. Nie podnosimy limitu wysiłku.

### Statystyki i tożsamość postaci

Każda cecha startuje z 10 i rośnie o 1 na poziom. Każdy awans daje ponadto 2 punkty kierunkowe. Przydział według udziału minut po scaleniu od poprzedniego progu. Dla mieszanych zajęć rozdziel punkty proporcjonalnie metodą największych reszt, remisy według kolejności w tabeli cech. W ramach jednego typu zachowuj ułamki między awansami. Kroki bez sesji traktuj jak marsz. Premia tygodniowa dziedziczy proporcje tygodnia. Po osiągnięciu pułapu dodatkowe minuty nie zmieniają rozkładu.

| Ruch | Podział kierunkowy |
|---|---|
| Siłowy | STR 70%, VIT 30% |
| Bieg | END 60%, AGI 40% |
| Rower | END 50%, STA 50% |
| Marsz i kroki | VIT 50%, END 50% |
| Pływanie | STA 50%, DEF 50% |
| Mobilność | AGI 70%, DEF 30% |
| Inna aktywność | po równo na sześć cech |

W ognisku można bezpłatnie przenieść całą pulę kierunkową do własnego układu. Limit na cechę to 70% puli zaokrąglone w górę. Powrót do automatu jednym wyborem. Żaden rodzaj aktywności nie blokuje klasy. Wzory używają wartości po ekwipunku.

| Cecha | Skutek w walce |
|---|---|
| STR | bazowa moc P = 8 + 1,2 × STR + 0,5 × poziom |
| VIT | maks. HP = 80 + 5 × VIT + 2 × poziom |
| END | regeneracja po turze = 8 + min(12, ⌊END/12⌋) |
| AGI | krytyk min(30%, 4% + 0,1 pp × AGI), koszt uniku spada o 1 co 25 AGI do minimum 12, przy remisie szybkości pierwszeństwo Konga |
| STA | maks. stamina = 50 + ⌊STA/2⌋ |
| DEF | redukcja zwykłych ciosów = min(60%, DEF / (DEF + 40 + 2 × poziom napastnika)) |

## 3. Ewolucja i specjalizacje

| Poziomy | Forma | Sylwetka, animacja, uzbrojenie | Nowość |
|---|---|---|---|
| 1–9 | Young Kong | Długie ręce, niski chód, oplot z korzeni, odpryski gliny | Uskok ziemi po samouczku |
| 10–24 | Wild Kong | Szerszy kark, skok na knykciach, kościane opaski | Pierwotny szał |
| 25–39 | Warrior Kong | Wyprost, rozbudowane barki, płyty z bazaltu, iskry | Ryk burzy i wybór klasy |
| 40–54 | Alpha Kong | Wysoka garda, grzywa, tarcza na ramieniu, kurz | Żelazna skóra |
| 55–69 | Berserker Kong | Skręt tułowia, masywne przedramiona, podwójny zamach | Cios tytana |
| 70–89 | Titan Kong | Ciężki krok, dłuższy wykrok, pancerz lawowy | Trzęsienie ziemi |
| 90–109 | Ancient Kong | Srebrny grzbiet, spokojny kontratak, unoszące się pieczęcie | Kontra przodków |
| 110–120 | Kong Sztrong — King of Titans | Korona z żeber wyspy, szeroka postawa, fala światła | Gniew króla |

Nazwa formy nie wymusza klasy. Od 25 poziomu wybór w obozie, zmiana poza walką bez opłaty. Berserker po dwóch kolejnych trafieniach wzmacnia ciężki cios o 25%. Guardian po idealnym bloku odzyskuje 10 staminy. Predator po uniku ma gwarantowany krytyk przy następnym podstawowym ataku. Titan zadaje ciężkim atakiem dodatkowy punkt przełamania. Każda ścieżka ma trzy węzły biegłości przy 50, 150 i 300 XP bojowego, kolejno wariant animacji, alternatywny efekt zamiast podstawowego oraz herb. Bez kumulacji mnożników.

**Po 120, poza MVP.** Dobrowolny prestiż „Kręgi korony” zachowuje poziom, statystyki i ekwipunek. Każdy krąg wymaga ośmiu różnych prób mistrzowskich i daje kosmetyczną inskrypcję. Lochy z trzema drogami, rajd solo z sojusznikami sterowanymi poleceniami oraz archiwalne wyzwania tygodnia bez utraty dostępu. Bez automatycznych walk.

## 4. Walka pod kciukiem

**Rekomendacja do akceptacji • taktyczne pojedynki z jawnym zamiarem wroga.** W pionie zapowiedź ataku i model mieszczą się nad dłonią. Na kołyszącym się pokładzie lub po odłożeniu telefonu nie traci się tury. Czas rzeczywisty wymagałby okien reakcji i ciągłego renderowania. Taktyka daje miejsce na przewidywanie, budowę zestawu i krótkie sesje bez tych kosztów.

### Reguły starcia

- Start z pełnym HP i staminą. Widać ikonę, tekst, przewidywane obrażenia po obronie, klasę szybkości i sposób przerwania zamiaru. Pasek równowagi bossa ma zwykle 4 segmenty. Faza druga rozpoczyna się przy ≤50% HP, zastępuje dopiero następną zapowiedź. Żadnej darmowej kontry przy zmianie fazy.
- Wybór jednej akcji zamyka wejście. Najpierw obrona i wzmocnienia, potem szybkie, zwykłe i ciężkie akcje. Remisy rozstrzyga wyższe AGI, następnie Kong. Pokonany nie działa. Złamana równowaga anuluje najbliższy niezrealizowany atak i zwiększa następne trafienie o 30%. Potem pasek wraca do pełna. Po przerwaniu wróg ma jedną turę odporności na przerwanie.
- Obrażenia = moc × mnożnik ciosu × premie × (1 − redukcja celu), zaokrąglone na końcu do najbliższej liczby, minimum 1 przy trafieniu. Krytyk ×1,5. Wróg nie losuje krytyków. Pancerz i blok mnożą się. Po turze odnów staminę do limitu. Odnowienie 2 oznacza dwie kolejne niedostępne tury. Animację wolno pominąć bez zmiany wyniku.
- Blok zatrzymuje 80% zwykłego trafienia i cały oznaczony grad. Unik omija pojedynczy cios i chwyt, zawodzi przeciw gradowi. Chwyt ignoruje blok. Fala sejsmiczna wymaga przerwania albo osłony. Błąd przy czerwonym ataku bossa zabiera co najmniej 25% maks. HP po pancerzu, przed poprawną obroną. Kolor zawsze ma podpis.
- Przegrana przy 0 HP kończy próbę, pokazuje rozstrzygającą turę i oferuje powtórkę. Wycofanie nie zużywa rzeczy. Zwycięstwo po pokonaniu wszystkich celów. Nie ma łupów za ucieczkę. Zamknięcie zachowuje ostatnią zatwierdzoną turę.

| Akcja | Koszt / odnowienie w turach | Efekt |
|---|---|---|
| Pięść | 0 / 0 | zwykła, 1 P, +6 staminy |
| Ciężki | 18 / 0 | ciężka, 1,8 P i 2 segmenty |
| Unik | 20 przed AGI / 1 | reakcja, otwiera okno kontry |
| Blok | 0 / 0 | reakcja, idealny przeciw gradowi |
| Uskok ziemi | 22 / 3 | szybka, 1,2 P i 2 segmenty wszystkim |
| Pierwotny szał | 12 / 4 | +40% mocy na 2 kolejne tury |
| Ryk burzy | 24 / 5 | przerywa zwykłych wrogów, boss traci 3 segmenty |
| Żelazna skóra | 14 / 4 | redukuje o 50% przez tę i następną turę, osłania od fali |
| Cios tytana | 32 / 3 | ciężka, 2,6 P, działa na jeden cel |
| Trzęsienie ziemi | 36 / 5 | zwykła, 1,7 P na wszystkich, usuwa tarcze |
| Kontra przodków | 18 / 3 | reakcja, idealny blok oddaje 2 P |
| Gniew króla | 40 / raz na walkę | szybka, 3 P po pierwszym przełamaniu |

Dwa miejsca na techniki, trzecie od poziomu 40, osobny przycisk ostateczny od 110. Dłuższe przytrzymanie lub przycisk informacji pokazuje opis. Przykład bez krytyków na poziomie 1 przy DEF wroga 0 i 55 staminy. Ciężki cios zadaje 37 i pozostawia po odnowieniu 45. Blok gradu daje 53. Uskok za 22 zadaje 25, zbija ostatnie dwa segmenty i anuluje chwyt. Następna pięść korzysta z premii 30%.

**Kalibracja.** Dla sugerowanego poziomu przyjmij referencyjnego Konga z równym rozkładem i bez sprzętu. Łuskowiec ma 52 HP, 0 DEF i moc 14. Pożeracz ma 210 HP, 0 DEF i moc 25. Dalsi zwykli wrogowie mają HP równe 3–5 referencyjnym pięściom po redukcji, bossowie 10–16. Zwykłe trafienie odbiera 12–18% referencyjnego HP, ciężkie 30–40%. Wartości zapisane w katalogu, bez skalowania do aktualnego sprzętu. Cel prób to zwycięstwo przygotowanego gracza w 2–4 próbach oraz poniżej 25% zwycięstw samą pięścią na równym poziomie. Badamy osobno automat i ludzi.

## 5. Atlas ośmiu krain

Każdy próg poza pierwszym wymaga pokonania poprzedniego strażnika. Poziom dotyczy wejścia do głównej walki. Wcześniej dostępne są zwiad i próba bez łupu. Sekret daje wpis i tytuł. Do odkrycia wystarczy wskazana liczba punktów szlaku lub warunek z ostatniej kolumny.

| Kraina i próg | Miejsce i łowcy | Materiał i trofeum bossa | Sekret i warunek alternatywny |
|---|---|---|---|
| Dżungla Źródeł · 1 | korzenie w mgle, Łuskowiec, żmija | łuska, Kieł Pnia | Gniazdo · 3 lub blok gradu |
| Dzikie Wyżyny · 10 | bazaltowe iglice, taran, sęp | bazalt, Naręcz Skały | Echo · 20 lub dwa przełamania |
| Zapomniane Ruiny · 20 | mozaiki w wodzie, skarabeusz, posąg | jadeit, Oko Skryby | Alfabet · 50 lub rozbicie tarczy |
| Kanion Czaszek · 32 | wiszące mosty, hiena, łucznik | kość, Pas Zgryzu | Bęben · 90 lub unik chwytu |
| Lodowe Turnie · 45 | błękitne groty, wilk, lodowy krab | szronit, Płaszcz Odwilży | Źródło · 140 lub walka bez zamrożenia |
| Morze Popiołu · 58 | pomosty nad lawą, salamandra, kowal | żużel, Pięści Kuźni | Miech · 210 lub przerwanie erupcji |
| Świątynia Tytanów · 72 | zatopione kolumny, strażnik, węgorz | perła, Pierścień Głębi | Dzwon · 300 lub zgaszenie trzech pieczęci |
| Królestwo Tytanów · 88 | korona nad chmurami, widmo, centurion | rdzeń, Korona Serca | Tron · 420 lub finał bez użycia szału |

### Karty strażników

| Boss i znak wizualny | Pierwsza faza → druga faza | Odpowiedź i efekt trofeum |
|---|---|---|
| Pożeracz Dżungli, szczęka porośnięta paprocią | pazur, grad, chwyt → dwa pazury przed chwytem | blok gradu odsłania gardło, Kieł daje +10% po bloku |
| Kamienny Strażnik, wirujące płyty | tarcza, młot → fala po tarczy | ciężki rozbija tarczę, Naręcz daje +1 przełamania raz na walkę |
| Skryba Bez Twarzy, maski z jadeitu | kopiuje ostatni cios → tworzy lustro | podstawowy przed kopią, Oko ujawnia drugą intencję raz |
| Łamacz Kości, żebra jak sidła | chwyt, szarża → szarża z gradem w następnej turze | unik, potem blok, Pas zwraca 4 staminy po uniku |
| Szronokieł, kły z lodu | oddech kumuluje mróz → pękanie lodu | atak ciężki rozgrzewa, Płaszcz anuluje jeden mróz |
| Vulkaron, komin na grzbiecie | żar, erupcja → krótsze ładowanie | przerwij komin, Pięści ignorują 10% DEF |
| Hydra Otchłani, trzy świetliste gardła | głowy kolejno sygnalizują atak → dwie aktywne | zmień cel lub użyj obszaru, Pierścień dodaje 8% obrażeń obszarowych |
| Pierwszy Tytan, pęknięte słońce | odtwarza poprzednie wzorce → przy 50% odwraca kolejność, przy 20% odsłania serce | zachowaj przełamanie na serce, Korona daje wybór techniki przed fazą |

Pierwsze zwycięstwo gwarantuje trofeum, żebro i 5 materiałów. Kolejne dają 2 materiały. Weteran po pierwszej wygranej zwiększa HP o 25% i zmienia kolejność. Mityczny po Weteranie dodaje unikatową reakcję i 40% HP względem podstawy. Za pierwsze ukończenie każdego wyższego wariantu otrzymujesz odpowiednio schemat i ozdobę. Każde pięć zwycięstw mitycznych w danej krainie pozwala wybrać brakujący element. Żadnego resetu tygodniowego.

## 6. Warsztat i nagrody

Dziesięć miejsc po jednej sztuce. Hełm daje VIT, napierśnik DEF, naramienniki END, rękawice STR, pas STA, nagolenniki AGI. Broń zmienia styl ciosu, amulet modyfikuje technikę, pierścień reakcję, relikt przełamanie. Widoczne co najmniej głowa, barki, tułów i pięści. Kastety zwracają staminę, młoty łamią pancerz, topory premiują krytyk, artefakty zmieniają obszar.

- Siedem rzadkości od zwykłej przez niepospolitą, rzadką, epicką, legendarną i mityczną po tytaniczną. Współczynniki 1 / 1,1 / 1,2 / 1,3 / 1,4 / 1,5 / 1,6. Główna premia sztuki to zaokrąglone (2 + próg przedmiotu / 10) × współczynnik × (1 + 0,1 × ulepszenie). Maksymalnie jeden efekt specjalny na sztukę. Te same nazwane efekty nie sumują się.
- Polowanie daje 1 materiał i 5 XP bojowego, boss 20 XP bojowego. Osłony dłoni kosztują 1 łuskę. Zwykły schemat wymaga 4 materiałów. Ulepszenia +1 do +5 kosztują kolejno 2, 4, 6, 8, 10 materiałów, bez losowej utraty. Rozbiórka zwraca połowę wydanych materiałów w dół. Blokada chroni założone i ulubione sztuki.
- Zestaw Korzenia przy 2 częściach daje 4 staminy po idealnym bloku, przy 4 częściach kolejny ciężki kosztuje o 4 mniej. Porównanie pokazuje zmianę cech, efektów i utratę progów zestawu. Tytaniczny wariant wymaga poziomu 110, schematu finału i trzech mitycznych rdzeni za wygrane z Pierwszym Tytanem. Bez losowania za pieniądze.

## 7. Dziennik, cele i odpoczynek

Plan tygodniowy zawiera dni ruchome, odpoczynek i dowolną liczbę szablonów. Przykładowe A klatka i triceps, B plecy i biceps, C barki i brzuch można zmienić, skopiować lub usunąć. Ćwiczenie własne ma nazwę, jednostkę i konwencję ciężaru, np. na hantel albo łącznie. Historia zachowuje starą wersję szablonu.

Wiersz serii pokazuje poprzedni wynik, kg, powtórzenia i opcjonalnie RPE 1–10 albo RIR 0–10. Dotknięcie kopiuje poprzedni wynik do edycji, drugie zatwierdza i uruchamia konfigurowalną przerwę. Można cofnąć, zamienić ćwiczenia, dodać rozgrzewkę i wyłączyć timer. Rekordy obejmują największy ciężar przy tej samej liczbie powtórzeń i najlepszą liczbę przy tym samym ciężarze, osobno według konwencji, bez rozgrzewek. Rekord jest informacją bez XP. Import sesji bez serii jest pełnoprawny.

| Rodzaj celu | Przykład i nagroda |
|---|---|
| Dzienny | wybierz zwiad, ruch lub odpoczynek, strona szkicownika |
| Tygodniowy | własny plan z możliwością przesunięcia, barwa sztandaru |
| Fabularny | oddaj pierwsze żebro, nowa scena w obozie |
| Eksploracja | odkryj Gniazdo, tytuł Tropiciela |
| Treningowy | zakończ dowolny szablon, pieczęć dziennika |
| Boss | przełam młot, grawer na naramienniku |
| Długoterminowy | zbierz osiem wspomnień klanów, mozaika |

Pominięcie celu nie zabiera nagród. Ukończone tygodnie sumują się bez wymogu ciągłości. Zaplanowany odpoczynek zalicza plan. Tryb przerwy wstrzymuje sugestie i pozostawia kampanię dostępną. Powrót pozwala pozostawić plan, zmniejszyć go lub odłożyć. Zmęczenie 1–5 i opcjonalny sen to prywatne notatki bez diagnozy, mnożnika i rekomendacji medycznej.

## 8. Ekrany i oprawa

Projekt referencyjny 430 × 932 punktów logicznych z dynamicznymi strefami bezpiecznymi. Dolna belka ma pięć podpisanych zakładek. Ustawienia są szóstym ekranem pod stałym przyciskiem w nagłówku. Na szerokości 320 układ przechodzi do jednej kolumny. Sterowanie minimum 44 × 44, odstępy 8, podstawowy tekst 17. Duży tekst przenosi treść do przewijania. VoiceOver czyta zamiar, koszt, wynik i stan zapisu.

| Ekran | Hierarchia od góry do kciuka | Stan pusty lub awaria |
|---|---|---|
| Kong | imię, poziom i XP, portret ok. 42% wysokości, forma, sześć cech, techniki, „Wyrusz” | sylwetka startowa i samouczek |
| Trening | plan, aktywna sesja, historia i rekordy, import, „Dodaj” | szybki wpis lub szablon, szkic po zamknięciu |
| Świat | pionowa mapa, cel i warunki, łup, „Podejmij próbę” | wyjaśnij blokadę i pokaż zwiad |
| Ekwipunek | postać, miejsca, filtry, porównanie, kuźnia | wskaż źródło materiału |
| Kronika | fabuła, cele, osiągnięcia, oś postępu i sumy aktywności | pierwszy wpis od opiekuna drzewa |
| Ustawienia | źródła i zgody, prywatność, kopie, grafika, dźwięk, język | pokaż dostępne opcje dla platformy |
| Arena | wróg i HP w górnych 35%, zamiar pośrodku, HP i stamina Konga, siatka 2 × 2 i pasek technik | wznów turę lub wróć bez nagrody |

**Oprawa.** Obsydian #111714, mech #29483B, jasna kość #F3E9D1, stare złoto #DBB76B, alarm #FF907C. Złoto prowadzi do działania. Brąz i kamień są na ramach, pod tekstem jednolite tło. Czytelność tekstu co najmniej 4,5:1. Oddech, ciężar dłoni i praca barków odróżniają formy. Dwa plany ruin i jeden plan mgły, punktowe światło na twarzy. Autorskie studyjne rysunki anatomii, osobne sylwetki i warstwy sprzętu, żadnych zastępczych figur w wydaniu.

Arkusz produkcyjny jednej formy obejmuje portret, dwa ujęcia sprzętu, spoczynek, krok, cios, zamach, blok, unik, trafienie i triumf. Boss ma dodatkowo czytelny wstęp do każdego ataku i zmianę fazy. Animacja sygnału nie narzuca limitu czasu. Tryb ograniczonego ruchu używa klatek kluczowych bez drgań i błysków. Dźwięki kamienia, liści i bębnów mają osobne przełączniki. Wszystkie komunikaty działają też w ciszy.

## 9. Zakres pierwszej grywalnej wersji

Pierwszy wycinek łączy jedną dżunglę, Young i Wild, dwóch wrogów, Pożeracza w dwóch fazach, rewanż, cztery akcje i dwie techniki, dwa widoczne miejsca sprzętu, jeden zestaw, kuźnię +1, jedną tajemnicę i trzy cele. Dziennik, kopia, odzyskanie po zamknięciu i import plikowy są częścią MVP. Wzory liczą do 120. Wersja demonstracyjna uczciwie opisuje brak kolejnych modeli i krain. Po 25 zachowuje ostatnią dostępną grafikę i cały postęp. Pełny atlas, klasy, pozostałe animacje i integracja natywna mają odrębne odbiory. Zatwierdzenie projektu otwiera wyłącznie fazę I.
