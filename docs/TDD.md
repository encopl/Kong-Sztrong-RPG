# Kong Sztrong RPG · Projekt techniczny

**TDD 1.0 · 25 grudnia 2026 · do akceptacji**

[Zasady rozgrywki, parametry i zakres MVP](GDD.md) · niezależne repozytorium · bez kodu aplikacji

## 1. Decyzja architektoniczna

Pierwsze wydanie to samodzielna PWA z lokalną bazą, bez konta, serwera aplikacji, zewnętrznych fontów, analityki i płatnych API. Docelowy telefon to iPhone 15 Pro Max i nowsze. Preferowany tryb pionowy, z zachowaniem używalności po obrocie. Stabilny adres HTTPS jest częścią tożsamości instalacji. Wersja iOS w Capacitor może w przyszłości współdzielić reguły i interfejs. Żadna funkcja kampanii nie zależy od Apple Health.

### Granice odpowiedzialności

| Warstwa | Odpowiada za | Nie powinna znać |
|---|---|---|
| Widoki React | formularze, nawigacja, dostępność, potwierdzenie importu | zapytań HealthKit i wzorów XP |
| Przypadki użycia | zapisz serię, zakończ trening, rozlicz import, wykonaj turę, odtwórz kopię | sposobu rysowania |
| Domena w TypeScript | kalendarz, unia czasu, rozwój, walka, łupy, kuźnia, misje | sieci, DOM, bazy i zegara systemowego |
| Porty | ActivityProvider, SaveStore, Clock, RandomSource, AssetStore, BackupPort | implementacji platformy |
| Adaptery | IndexedDB, pliki, opcjonalny most Swift, zegar, lokalne zasoby | przyznawania nagród |
| Prezentacja sceny | Canvas 2D, atlasy, dźwięk, kolejka efektów | mutacji stanu gry |

Katalogi docelowe to app, features, domain, ports, adapters, content, render, tests oraz docs. Zależności prowadzą do domeny. Katalog treści zawiera stabilne identyfikatory, klucze tłumaczeń, parametry i odwołania do atlasów. Walidator odrzuca zduplikowane ID, nieistniejące łupy, zamknięte cykle warunków oraz brak polskich tekstów. Każda komenda ma ID operacji i oczekiwaną rewizję zapisu. Widok wyświetla wynik po zatwierdzeniu transakcji.

### Silnik turowy

Stan obejmuje wersję reguł i spotkania, ziarno i pozycję generatora, identyfikator tury, uczestników, HP, staminę, aktywne efekty, odnowienia, fazę, intencje i migawkę ekwipunku. Sekwencja to przygotowanie, jawny zamiar, wybór, rozstrzygnięcie, zapis, prezentacja i nowy zamiar lub zakończenie. Domena otrzymuje stan oraz jedną akcję. Zwraca nowy stan i uporządkowane zdarzenia. Ta sama sekwencja musi odtworzyć wynik bez renderera.

W transakcji jednej tury sprawdź rewizję i koszt, rozstrzygnij szybkość, przełamanie, śmierć, statusy i następną fazę według GDD. W zwycięskiej turze zapisz również łup, biegłość, osiągnięcia i zamknięcie spotkania. Identyfikator nagrody pierwszej wygranej zawiera bossa i trudność, powtórki identyfikator spotkania. Podwójne stuknięcie lub zamknięcie podczas animacji nie powtarza losowania. W tle brak tur, łupów i odnowień bojowych. Nowa wersja kończy starą walkę na zgodnych regułach lub proponuje bezkosztowy restart z komunikatem.

## 2. Dobór technologii i weryfikacja

Przegląd dokumentacji i licencji projektów głównych. Zakresy są kandydatami. Nie instalowano paczek, nie utworzono lockfile i nie wykonano testów zgodności. Przed zamrożeniem wersji w fazie I wymagany jest czysty build, kontrola zależności pośrednich, licencji, komunikatów peer dependencies i uruchomienie pakietu produkcyjnego w obu silnikach.

| Kandydat i licencja | Kontrola zgodności i decyzja |
|---|---|
| [React i React DOM](https://github.com/facebook/react) 19 · MIT | jedna wersja obu pakietów, formularze i dostępny DOM. Canvas poza cyklem aktualizacji React |
| [TypeScript](https://github.com/microsoft/TypeScript) · Apache-2.0 | stabilny kompilator zgodny z typami React, osobna kontrola typów w trybie strict. Transpilacja przez Vite nie wystarcza |
| [Vite](https://github.com/vitejs/vite) 8 · MIT | [domyślny cel kompilacji obejmuje Safari 16.4+](https://vite.dev/guide/build). Docelowo iOS 17+ w PWA, kontrola API oddzielnie. Narzędzia budowania na Node 22.12+ lub zgodnej linii LTS |
| [Dexie](https://github.com/dexie/Dexie.js) 4 · Apache-2.0 | lokalne IndexedDB bez Dexie Cloud, [uwagi dla Safari](https://dexie.org/docs/IndexedDB-on-Safari). Próby utraty połączenia z bazą po wznowieniu |
| [Workbox](https://github.com/GoogleChrome/workbox) · MIT | generacja manifestu precache po buildzie. [vite-plugin-pwa](https://github.com/vite-pwa/vite-plugin-pwa) MIT jako alternatywa po sprawdzeniu wersji Vite w peer dependencies. Jeden mechanizm SW |
| Canvas 2D i WebP | wbudowane w platformę. Bez dodatkowego silnika graficznego do chwili pomiarów |
| [Vitest](https://github.com/vitest-dev/vitest) 4.1 · MIT | [obsługa Vite 8](https://vitest.dev/blog/vitest-4-1.html), testy domeny bez DOM |
| [Playwright](https://github.com/microsoft/playwright) · Apache-2.0 | Chromium i WebKit w wersjach powiązanych z runnerem. [WebKit nie jest Safari na iPhonie](https://playwright.dev/docs/browsers#webkit) |
| [Capacitor](https://github.com/ionic-team/capacitor) 8 · MIT | opcjonalnie faza V. Spójny major core, CLI i iOS, [środowisko iOS](https://capacitorjs.com/docs/getting-started/environment-setup) z Xcode 26 lub nowszym dla tej linii. Ponownie zweryfikować wymogi dystrybucji |

Zachować pliki licencyjne i wymagane informacje o autorach. Rejestr każdego obrazu, fontu i efektu obejmuje autora, źródło, prawa do modyfikacji i redystrybucji, dowód licencji, wersję i rozmiar. Nie importować zasobów ani historii innych projektów. Przy wątpliwych prawach wykluczyć zasób z paczki.

## 3. PWA na długi rejs

1. **Instalacja.** Przy pierwszym połączeniu Safari otwiera HTTPS. Manifest ma stałe id, start_url i scope zgodne z podfolderem hostingu, standalone, preferencję portrait, ikony 192 i 512, wariant maskable oraz ikonę Apple. Użytkownik wybiera „Udostępnij” i „Do ekranu początkowego”. Pierwsze otwarcie z ikony jeszcze online. Oddzielny test trybu samodzielnego, bez założenia wspólnej bazy z kartą Safari.
2. **Gotowość.** Precache obejmuje dokument startowy, wszystkie fragmenty JS i CSS, tłumaczenia, fonty, katalog, modele, dźwięki i sceny dostępnego wydania. Ekran „Gotowe na rejs” dopiero po przejęciu kontroli przez SW, sprawdzeniu kompletności i próbie odczytu oraz zapisu bazy. Przerwany transfer można wznowić. Nieukończona paczka wskazuje brakujące krainy i rozmiar. Żadnej funkcji pobieranej dopiero przy pierwszej walce offline.
3. **Uruchomienie.** Statyczne pliki z hashem z lokalnej pamięci, nawigacja w obrębie aplikacji do zgodnego dokumentu. Routing przez fragment URL działa przy odświeżaniu na Pages. Pliki użytkownika nigdy nie trafiają do pamięci SW. Powrót z tła ładuje stan, aktualizuje tylko zegar przerwy i uruchamia dozwoloną synchronizację. Timer opiera się na czasie zakończenia, bez obietnicy alarmu przy zamkniętej PWA.
4. **Aktualizacja.** Pobierz całą nową wersję obok starej. Przy małej ilości miejsca przerwij pobieranie. Aktywacja po zgodzie na bezpiecznym ekranie, zapisaniu szkiców i zamknięciu starszych kart. Stary zestaw usuń dopiero po poprawnym otwarciu nowej bazy. Migracja danych i wymiana cache są oddzielnymi operacjami. Znacznik ostatniego poprawnego uruchomienia kieruje po awarii do odzyskiwania. Starszy klient nie zapisuje nowszego schematu.
5. **Trwałość.** Sprawdzać estimate i prosić o persist, jeśli dostępne. [WebKit może usunąć dane witryny](https://webkit.org/blog/14403/updates-to-storage-policy/). Brak obietnicy trwałości bez kopii poza aplikacją. Przed rejsem test zimnego startu z ikony w trybie samolotowym i próbne odtworzenie w odrębnym profilu. Przed usunięciem ikony, czyszczeniem Safari lub zmianą hosta wykonać eksport.

**Izolacja.** GitHub Pages w ścieżce użytkownika współdzieli origin z innymi jego projektami. [Reguła samego pochodzenia](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy) nie izoluje IndexedDB według ścieżek. Unikatowy prefiks bazy i cache zapobiega kolizjom nazw, nie daje poufności. Na wspólnym hoście zalecamy próby na danych syntetycznych. Dla realnego dziennika preferowany dedykowany origin, np. osobna organizacja z własnym adresem Pages lub bezpłatna izolowana subdomena statyczna. Ograniczyć skrypty i połączenia CSP, bez zdalnych skryptów, embedów, reklam i przesyłania treści w URL. Publiczne repozytorium zawiera wyłącznie sztuczne przykłady.

## 4. Model danych i ochrona postępów

Jedna lokalna baza z wersjonowanymi tabelami. Jeden profil w MVP, klucz profilu od początku. Wszystkie rekordy użytkownika mają ID, rewizję i czas zmiany UTC. Unikatowe indeksy uwzględniają profil i aktywną generację zapisu.

| Zbiór | Klucz i pola | Reguła |
|---|---|---|
| Profile, Settings | profil, język, preferencje, strefa, granica XP, pauza, zgody | brak nazwiska i konta |
| Plans, Templates, Exercises | ID, wersja, dni, cele, jednostki, konwencja ciężaru | historia odwołuje się do migawki |
| Sessions, Sets | sesja, numer serii, ćwiczenie, ciężar w gramach, powtórzenia, RIR lub RPE, przerwy | tylko zakończona sesja jest kandydatem do XP |
| SourceRecords | dostawca + źródło + zewnętrzne ID, wersja, status, zakres UTC, offset, typ, metry, kroki | unikatowe w źródle, brak surowego pliku |
| Activities, Links | kanoniczne ID, przedziały, źródła, decyzja o scaleniu, powiązanie sesji | wiele obserwacji może opisywać jedno zdarzenie |
| DailyTotals, WeekTotals | dzień lub poniedziałek, sekundy według typu, XP, szlak, wersja reguł | projekcje odtwarzalne ze zdarzeń |
| RewardLedger | unikatowy klucz powodu, kwota, korekta, wersja, identyfikator operacji | księgowanie różnicy, bez powtórnych nagród |
| Hero, Mastery | XP fizyczne, biegłość, rozkład punktów, klasa, techniki | poziom i forma wynikają z progów |
| Inventory, Equipment, Wallet | ID sztuki, definicja, poziom, blokada, miejsce, materiały | jedna sztuka w jednym miejscu, saldo ≥ 0 |
| World, Quests, Achievements | region, wybory, odkrycia, okres, stan, odebrana nagroda | pierwszy łup i osiągnięcia jednokrotne |
| Encounters, Operations | walka, wersja, tura, ziarno, rewizja, wynik operacji | najwyżej jedna aktywna walka |
| Sync, Imports | dostawca, zakres, kursor lub odsyłacz, partia, błędy | kursor dopiero po zapisie całej strony |
| Recovery, Metadata | wersje schematu, zasad i treści, aktywna generacja, stan migracji | nie eksportować sekretów ani tokenów |

**Transakcje.** Zakończenie sesji, zapis aktywności, przeliczenie dziennych i tygodniowych sald, aktualizacja bohatera i misji to jedna transakcja. Analogicznie kuźnia łączy koszt i wynik. Parsowanie plików i komunikacja z systemem odbywają się przed transakcją. Konflikt rewizji wymusza odczyt najnowszego stanu. Duży import trafia do niewidocznej generacji, a przełączenie jest atomowe po walidacji. Przy braku miejsca zachowaj poprzednią generację, pokaż niezapisane zmiany i umożliw eksport.

### Kopia i migracje

Format 1 zawiera nazwę formatu, schemaVersion, rulesVersion, contentVersion, createdAtUTC, liczniki, dane i sumę SHA-256 kanonicznej treści do wykrywania błędów transmisji. Suma nie uwierzytelnia autora. Prywatną kopię z historią domyślnie chronić hasłem przez standardowe Web Crypto, AES-GCM i PBKDF2 z losową solą i nowym wektorem dla każdej kopii. Parametry wersjonowane, sprawdzone na telefonie przed wydaniem. Bez hasła nie ma odzyskania. Oddzielny eksport postaci pomija dziennik i dane zdrowotne. Przed eksportem pokaż zakres i miejsce zapisu. Natywne dane HealthKit podlegają dodatkowym ograniczeniom z sekcji 6.

Odtwarzanie zastępuje cały profil po potwierdzeniu. Sprawdź limit rozmiaru, poprawność hasła, strukturę, skończone liczby, daty, zakresy, duplikaty, relacje, salda oraz zgodność progów. Pokaż datę, poziom i liczbę sesji przed i po. Odrzuć nieznaną nowszą wersję bez zapisu. Dla starszych przejdź kolejno przez każdą migrację na kopii roboczej. Zachowaj poprzedni stan do udanego otwarcia. Odtworzenie samej postaci ustanawia nową granicę XP i zamraża wcześniejsze saldo, aby ponowny import historii nie dawał powtórek. Kopie z różnych urządzeń nie są automatycznie łączone.

## 5. Dane o ruchu

Każdy ActivityProvider wystawia dostępne typy i możliwości, stan dostępności, prośbę o zakres, odczyt stron historii i zmian oraz możliwość odłączenia. Wynik to rekordy dodane lub zmienione, jawne usunięcia, kursor, ostrzeżenia i status kompletności. Tylko wspólna warstwa uzgadniania może naliczyć XP.

| Dostawca | Źródło i częstotliwość | Granica zaufania |
|---|---|---|
| ManualActivityProvider | zapis formularza albo ukończenie treningu | własne ID sesji, edycja pod tym samym ID |
| FileImportProvider | plik JSON lub CSV UTF-8 wskazany w selektorze | podgląd mapowania, licznik nowych, spornych i pominiętych |
| ShortcutActivityProvider | opcjonalny plik w tym samym formacie | wymaga próby na urządzeniu, bez gwarancji automatu |
| HealthKitActivityProvider | most natywny, start, wznowienie, odświeżenie | tylko odczyt zatwierdzonych typów, bez wymogu Apple Watch |

**Umowa pliku v1.** Dla treningu wymagane są typ, początek i koniec ISO 8601 z przesunięciem. Opcjonalne source, externalId, updatedAt, distanceM, steps i activeKcal. Dla agregatu wymagane są data, strefa, rodzaj i wartość z jednostką. Osobny znacznik usunięcia wymaga źródła i ID. Daty lokalne bez offsetu kieruj do wyboru strefy. Obsłuż przecinek dziesiętny przy separatorze średnikowym. MVP przyjmuje do 5 MB i 10 000 wierszy na partię. Uszkodzone wiersze mają numer i przyczynę, import poprawnych wymaga potwierdzenia. Żadnego wykonywania formuł, HTML i odsyłaczy z pliku.

### Rozliczenie, duplikaty i strefy

1. Normalizuj do sekund UTC, metrów i stabilnego typu. Zachowaj pierwotną strefę IANA, jeśli jest znana, oraz offset obu końców. Czas licz z chwil UTC. Przedziały są lewostronnie domknięte. Odrzucaj czas ujemny, przyszłe zakończenie i wartości nieliczbowe. Długie, nietypowe sesje pokaż do potwierdzenia.
2. Trafienie w klucz źródła aktualizuje istniejącą obserwację. Przy braku ID użyj odcisku źródła, typu, początku i końca. Powtórzenie nie zmienia salda. Zmieniony czas bez ID to kandydat do uzgodnienia, nie pewna nowa aktywność.
3. Ten sam typ, różnica początku do 5 min i pokrycie co najmniej 80% krótszej sesji tworzą propozycję połączenia. Różne sporty z nakładką wymagają wyboru priorytetu. Sporne wpisy nie dają dodatkowego XP przed decyzją. Zachowuj serie z dziennika, a czas z wybranego źródła lub potwierdzonej unii. Podział na dwa zdarzenia nie podwaja wspólnych sekund.
4. Podziel na dni według jednej strefy rozliczeń, domyślnie wybranej przy zakładaniu profilu. Zegar statkowy może mieć stały offset niezależny od systemu. Daty wyświetlania są niezależne. Zmiana strefy rozliczeń od kolejnego początku tygodnia, z zapisaną granicą UTC i skróconym lub wydłużonym dniem przejścia. Nie przeliczaj historii od zmiany zegara. Agregat bez informacji o rozkładzie godzinowym nie jest dzielony proporcjonalnie, wymaga przypisania do jednego dnia.
5. Na każdy odcinek wybierz jeden sport. Przytnij czas do 90 min w kolejności chronologicznej, przy remisie według zatwierdzonego priorytetu. Dla agregatów kroków i dystansu użyj jednego uzgodnionego wyniku na miarę, bez sumowania telefonu i zegarka. Wybierz większe XP według GDD. Nadwyżka kroków ponad XP czasu ma profil marszu. Przy progu tygodniowym zaliczaj tylko część mieszczącą się w limicie.
6. Przy zmianie przelicz oba dotknięte tygodnie i zależne projekcje od najwcześniejszej różnicy. Zapisz tylko różnicę względem księgi. Jawne usunięcie obserwacji nie kasuje innych źródeł. Korekta błędnego wpisu może cofnąć nienależne XP po pokazaniu skutków. Odpoczynek nigdy ich nie cofa. Zachowaj przedmioty i wybory fabularne, wstrzymaj użycie cech wymagających wyższego poziomu. Ręczny rozkład przy zmniejszeniu puli przeskaluj proporcjonalnie. Nie przyznawaj ponownie zdobytych trofeów.
7. Odłączenie zatrzymuje odczyt. „Usuń dane źródła” usuwa obserwacje, powiązania, kursory i lokalne kopie awaryjne zawierające dane, przelicza saldo i wyłącza ponowny import do nowej zgody. Zachowuje niezależne wpisy ręczne. „Usuń profil” usuwa również księgę i wszystkie ustawienia. Pliki wyeksportowane przez użytkownika pozostają poza kontrolą aplikacji.

**Próby graniczne.** 23.50–00.20 przy stałym offsecie daje 10 i 20 minut. 01.30 +01 do 03.30 +02 to 60 minut. Dwa identyczne importy po zmianie daty telefonu dają taki sam wynik. Po przekroczeniu linii zmiany daty nie powstaje drugi zapis tej samej sesji. Zegar urządzenia w pełni offline nie jest niezależnie weryfikowalny. To świadomy kompromis dla gry prywatnej.

## 6. Apple Health i Apple Watch

### Co można dostarczyć

[HealthKit](https://developer.apple.com/documentation/healthkit) jest frameworkiem platform Apple. Safari i zainstalowana PWA nie mają udokumentowanego interfejsu do HKHealthStore. Nie planujemy przycisku „Połącz zegarek” w wersji WWW. Trening z zegarka może trafić do wersji natywnej przez magazyn Zdrowia na iPhonie po synchronizacji urządzeń. Bezpośrednie sterowanie treningiem zegarka lub transmisja na żywo wymagałyby osobnego projektu watchOS i nie wchodzą do zakresu.

**Trzy ścieżki danych**

- **Plik.** [Eksport Zdrowia](https://support.apple.com/en-ie/guide/iphone/iph5ede58c3d/ios) zawiera XML i może obejmować bardzo szerokie dane. Import JSON/CSV z MVP nie czyta automatycznie tego archiwum. W fazie V rozważyć selektywny parser strumieniowy w Web Workerze z limitami wielkości po rozpakowaniu, odrzucaniem encji zewnętrznych, niebezpiecznych ścieżek i zagnieżdżonych archiwów. Użytkownik przed analizą wybiera zakres. Ignorować niepotrzebne pola i trasy GPS. Zbyt duży plik ma kończyć się podpowiedzią o eksporcie węższego zakresu przez Skróty.
- **Skróty.** Apple opisuje [Find Health Samples](https://support.apple.com/guide/shortcuts/intro-to-find-and-filter-actions-apd3c845e881/ios). Próba ma sprawdzić dostępne na danym iOS typy, jednostki, offset, identyfikatory, treningi i możliwość zapisu lokalnego pliku w „Na moim iPhonie”. Najpierw porównaj kroki jednego dnia, potem trening z zegarka, powtórzenie i korektę. Jeżeli nie ma stabilnego ID, użyj procedury uzgodnienia. Jeżeli nie ma danego typu, nie pokazuj go jako obsługiwanego. Odczyt pliku przez PWA wymaga wskazania przez użytkownika. Nie przekazuj danych przez URL, schowek ani publiczny webhook. Automatyzacja zapisu pliku nie oznacza samoczynnego odczytu przez zamkniętą PWA.
- **Capacitor.** Własny minimalny plugin Swift tylko do odczytu. Lokalny pakiet aplikacji w WKWebView, bez pobierania zdalnego kodu i bez zależności od SW. Most udostępnia wyłącznie określone operacje i oczyszczone rekordy. Nawigacja do obcych stron poza widokiem z uprawnieniami. Migracja z PWA przez zweryfikowaną kopię, nigdy przez założenie wspólnego IndexedDB.

| Zgoda na odczyt | Reprezentacja i wykorzystanie |
|---|---|
| HKWorkout | rodzaj, początek, koniec, czas aktywny, identyfikator, źródło. Siłowy tradycyjny i funkcjonalny, bieg, marsz, rower, pływanie, mobilność, pozostałe jako inne |
| stepCount | dzienny agregat do porównania z czasem |
| distanceWalkingRunning, distanceCycling, distanceSwimming | metry szlaku, bez powielania dystansu już zawartego w treningu |
| activeEnergyBurned | opcjonalne podsumowanie, bez wpływu na grę |
| heartRate | opcjonalne lokalne podsumowanie treningu, bez surowego przebiegu w grze |
| sleepAnalysis | opcjonalny czas snu po scaleniu zachodzących faz, bez czasu „w łóżku” jako snu |
| bodyMass | osobna zgoda, wyłącznie prywatny widok wartości i daty, bez wpływu na cele |

Gdy trening zawiera pauzy, korzystać z przedziałów zdarzeń. Gdy znany jest wyłącznie czas aktywny, nie przypisuj mu automatycznie pełnego zakresu zegarowego. Przy nakładkach o nieznanym rozkładzie wymagaj potwierdzenia. Żadnego wnioskowania o seriach z tętna. Domyślna propozycja obejmuje wyłącznie treningi. Każdy dodatkowy typ włącza się oddzielnie. Brak danych medycznych i uprawnień zapisu.

### Procedura synchronizacji natywnej

1. Sprawdź dostępność HealthKit, wyjaśnij cel i poproś o wybrane typy dopiero z ekranu źródeł. [Apple ogranicza rozpoznawanie odmowy odczytu](https://developer.apple.com/documentation/healthkit/authorizing-access-to-health-data). Pusty wynik oznacza „Brak widocznych danych”. Nie zeruj historii, nie utożsamiaj sukcesu okna autoryzacji ze zgodą na każdy typ.
2. Pierwsze uruchomienie pobiera wybrany przedział historii stronicami. Dla każdej kombinacji typu, filtra i profilu przechowuj osobną kotwicę [HKAnchoredObjectQuery](https://developer.apple.com/documentation/healthkit/hkanchoredobjectquery). Nie przesuwaj początku filtra bez zbudowania nowej kotwicy. Dla kroków i dystansu korzystaj z agregatów statystycznych i sprawdź zgodność z aplikacją Zdrowie na zestawie iPhone + Watch. Nie sumuj równoległych źródeł bez kontroli.
3. Po wznowieniu i ręcznym odświeżeniu pojedyncza kolejka odczytuje nowe i usunięte UUID. Zmiana może pojawić się jako usunięcie i nowy obiekt. Rozlicz parę w jednej partii i powiąż ją z dziennikiem. Dla usunięcia bez czasu użyj lokalnego indeksu UUID → dzień. Gdy nie ma mapowania, uruchom kontrolne uzgodnienie zakresu. Brak wpisu na stronie nie jest dowodem usunięcia.
4. Najpierw utrwal stronę i jej identyfikator w bazie, następnie potwierdź kursor w części natywnej. Awaria pomiędzy zapisami powoduje bezpieczne ponowienie. Ostatnie 7 dni odświeżaj kontrolnie, starsze zmiany obsługuj przez kotwice i ręczne ponowne uzgodnienie. Po zmianie telefonu lub utracie kotwicy odbuduj indeks, bez ponownego przyznania nagród.
5. Obserwacja w tle jest opcjonalną optymalizacją po fazie V. System może opóźniać dostarczenie lub blokować odczyt przy zablokowanym telefonie. Odłóż operację do odblokowania. Podczas zamknięcia nie uruchamiaj walki. Pokaż czas ostatniej poprawnej synchronizacji i liczbę konfliktów.

**Warunek dopuszczenia.** [Ochrona prywatności HealthKit](https://developer.apple.com/documentation/healthkit/protecting-user-privacy) i [App Review Guidelines, zwłaszcza 5.1.3](https://developer.apple.com/app-store/review/guidelines/#health-and-health-research) wymagają szczególnej ostrożności. Funkcja fitness musi być realna i czytelna w produkcie oraz opisie. Dziennik, plan i analiza historii są samodzielnie użyteczne. Powiązanie z grą wymaga osobnego sprawdzenia zasad przed dystrybucją. Akceptacja Apple nie jest pewna. Przy niezgodności wyłącz most i zachowaj pełną wersję ręczną.

Żadnej sprzedaży, reklam, profilowania, logowania próbek lub synchronizacji prywatnych danych zdrowotnych do iCloud. W wersji natywnej przechowuj takie rekordy w chronionym magazynie wyłączonym z kopii chmurowej, oddzielonym od dziennika WWW. Warstwa Swift przekazuje minimum niezbędne do lokalnego rozliczenia. Dane źródłowe, kotwice i identyfikatory HealthKit są wykluczone z przenośnej kopii. Domyślnie przenoś tylko niezależny stan gry i zatwierdzone saldo z granicą czasową. Przed włączeniem eksportu sprawdź również dane pochodne i możliwość ponownego ustalenia salda. Jeśli nie można zagwarantować właściwej izolacji, zablokuj eksport zależnych pól. Przy odtworzeniu historii sprzed granicy utwórz widok porównawczy bez XP. Nie obiecuj odzyskania usuniętych danych źródłowych.

### Wymagania sprzętowe i instalacja

| Wariant | Koszt bez pracy i sprzętu | Instalacja, zalety i ograniczenia |
|---|---|---|
| PWA | 0 USD przy publicznym repozytorium i [GitHub Free Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | Safari, bez podpisu i terminu profilu. Brak bezpośredniego HealthKit. Pierwsze pobranie wymaga sieci. Prywatne repo z Pages może wymagać płatnego planu |
| Capacitor i Swift | narzędzia bez opłaty licencyjnej, osobno Mac i ewentualne członkostwo | ponowne użycie logiki i UI, podpis aplikacji, weryfikacja mostu i izolacji. Najlepszy kandydat do automatycznego odczytu |
| SwiftUI i natywny renderer | podobne koszty konta, dodatkowa praca nad drugim UI i regułami | najwięcej kontroli nad iOS i dostępnością, osobne testy zgodności z PWA, brak automatycznego przeniesienia kodu TypeScript |

1. Potrzebny jest dostęp do Maca z macOS zgodnym z wybranym [Xcode](https://developer.apple.com/support/xcode/), narzędzia wiersza poleceń, właściwy SDK, Apple Account i fizyczny iPhone. Sam Windows wystarcza do rozwoju WWW, nie do lokalnego podpisania kompilacji iOS. Koszt zakupu lub wynajmu Maca zależy od posiadanego sprzętu.
2. Przygotować identyfikator pakietu i zespół, włączyć automatyczne podpisywanie, [HealthKit w Signing & Capabilities](https://developer.apple.com/documentation/xcode/configuring-healthkit-access) i opis NSHealthShareUsageDescription w języku użytkownika. Zweryfikować profil, entitlement i dostępność funkcji dla danego zespołu. Nie włączać zapisu, danych klinicznych ani dostaw w tle na zapas.
3. Do próby lokalnej połączyć i sparować telefon, zaufać komputerowi, włączyć Developer Mode, wybrać urządzenie w Xcode, podpisać i uruchomić. [Bezpłatny Personal Team](https://developer.apple.com/support/compare-memberships/) ma profile na 7 dni i ograniczone możliwości. Nie zakładamy dostępności HealthKit dla tego profilu bez sprawdzenia. Ponowne podpisywanie wyklucza ten wariant jako podstawę wielomiesięcznego rejsu.
4. [Apple Developer Program](https://developer.apple.com/programs/enroll/) kosztuje standardowo 99 USD rocznie lub lokalny odpowiednik. Nie jest wymagany do PWA. [TestFlight](https://developer.apple.com/testflight/) ma ograniczenie 90 dni na kompilację i wymaga instalacji kolejnych wersji. Do wydania App Store potrzebne są podpis dystrybucyjny, App Store Connect, opis prywatności, polityka prywatności i ocena Apple. Żadnych zakupów w ramach planu. Przy budżecie zerowym pozostajemy przy PWA i imporcie plikowym.

## 7. Budżety jakości

Wartości do sprawdzenia, nie wyniki pomiarów. Pierwszy widok do 2 MB transferu skompresowanego, komplet MVP do 30 MB, późniejszy komplet do 150 MB. Atlasy WebP dzielone według scen i form, maks. 2048 × 2048, rozkodowany atlas RGBA tej wielkości zajmuje około 16 MiB. Trzymać najwyżej trzy takie atlasy jednocześnie, zwalniać odwołania po zmianie sceny. Ograniczyć współczynnik renderowania do 2 w trybie standardowym. Cel 30 kl./s przy animacji, statyczna scena bez ciągłej pętli. W ukryciu zatrzymać renderer i dźwięk. Efekty opcjonalne, bez automatycznego dźwięku przed gestem.

Na fizycznym telefonie celem jest zimny start z lokalnej pamięci do 3 s w 9 z 10 prób, potwierdzenie serii w 150 ms dla 95% prób i brak stałego wzrostu pamięci po 20 zmianach sceny. Porównać dwie 30-minutowe sesje przy tej samej jasności, stanie baterii, temperaturze i trybie sieci. Zapisać wersję iOS, model, ustawienia, czas aktywnej animacji i zużycie w punktach procentowych. Wzrost zużycia o ponad 20% względem porównywalnego pomiaru wymaga powtórki i analizy. Tryb ekonomiczny ogranicza scenę do 15 kl./s i wyłącza parę, cząstki i paralaksę.

## 8. Plan dostaw i odbiór

Orientacyjny nakład jednej osoby przy pracy pełnoetatowej i dostępnej pomocy graficznej. Tygodnie liczone od akceptacji. Wycena jest hipotezą. Po pierwszej kompletnej animacji i pierwszym bossie ponownie oszacować produkcję atlasów. Bez dostępu do Maca etap natywny pozostaje oddzielnym zadaniem, prace nad kampanią mogą trwać dalej.

| Faza | Tygodnie | Małe kroki i kryterium odbioru |
|---|---|---|
| I · Fundament | 1–3 | osobne zmiany dla powłoki, bazy i migracji, postaci oraz offline. Pięć zakładek i ustawienia, polski interfejs, autorski Young Kong, eksport i import. Produkcyjny build działa pod ścieżką podrzędną. 10 zimnych uruchomień offline w każdym wspieranym środowisku testowym. Przerwana aktualizacja zachowuje wersję działającą |
| II · Ruch | 4–7 | szablony, serie, timer, historia, rekordy, wpis skrócony, pauza, plik, XP. Powtórzenie partii 10 razy bez zmiany salda, korekta między tygodniami, przejście północy, DST, brak wpisów po anulowaniu. Wyniki tabeli GDD zgodne dla 13, 26 i 52 tygodni |
| III · Walka | 8–11 | walidacja akcji, dwa typy wroga, boss w dwóch fazach. Identyczny wynik powtórki z ziarnem. Każdą intencję da się odczytać bez koloru i dźwięku. Zamknięcie przed i po zapisie ostatniej tury daje dokładnie jeden łup |
| IV · Grywalne MVP | 12–16 | jedna kraina, dwie formy, dwa widoczne miejsca, zestaw, warsztat, sekret i trzy cele. Pełna droga od sesji do pokonania Pożeracza, ulepszenia i odtworzenia kopii w trybie samolotowym. Raport z rzeczywistego telefonu przed uznaniem gotowości na rejs |
| V · Apple Health | 17–22 | najpierw próba Skrótów i ocena prywatności. Osobno po zapewnieniu sprzętu i podpisu próba mostu, historii, kotwic, odmowy, wycofania zgody, zmiany i usunięcia. Porównać 7 dni z iPhonem i Watch. Każda różnica wyjaśniona. Bez urządzeń status natywnej części pozostaje niezweryfikowany |
| VI · Kampania | 23–42 | wydawać krainami, każda z bossem, łupem, sekretem i testem balansu. Łącznie 8 form i krain, 4 klasy, 10 miejsc, 7 rzadkości i warianty trudności. Przejście wszystkimi klasami bez wymaganego sportu, przejście od wersji MVP bez utraty stanu. Prestiż, rajdy i lochy w osobnych przyrostach po głównej kampanii |
| VII · Stabilizacja | 43–46 | rzeczywisty iPhone 15 Pro Max, Safari oraz tryb z ikony, test 7 dni bez sieci, odzyskanie po utracie danych, kontrola pamięci, baterii i balansu rocznego. Brak otwartych usterek utraty zapisu, podwójnych nagród i niezamierzonego transferu danych |

**Odbiór każdego przyrostu.** Testy Vitest dla zmienionych reguł, migracje na zachowanych syntetycznych kopiach, build produkcyjny, scenariusze Playwright w Chromium i WebKit, szerokości 320, 390 i 430 oraz powiększony tekst. Test offline z odcięciem sieci, zamknięciem i ponownym otwarciem tej samej instalacji. Jeżeli silnik automatyzacji nie obsługuje potrzebnej funkcji, raportować lukę i wykonać próbę urządzeniową. Zrzuty z danymi syntetycznymi. Osobny raport zawiera funkcje, wyniki wraz z liczbą pominiętych testów, błędy, ograniczenia, ryzyka, zrzuty i propozycję następnej fazy. Nie utożsamiać emulacji z testem iOS.

### Zestaw regresji przed wydaniem

| Przypadek | Oczekiwany wynik |
|---|---|
| 30 dni zamknięcia bez nowych zdarzeń | identyczne XP, HP, tura, materiały i liczba przedmiotów |
| Zapisana seria, zamknięcie, ponowne otwarcie | jedna seria, zachowany szkic, timer pokazuje właściwy pozostały czas |
| Sesja 60 min i 6000 kroków tego samego dnia | 90 XP przed premią, 6 punktów szlaku |
| Dwa treningi 30 min o tej samej godzinie | po uzgodnieniu 60 XP, brak podwójnych minut |
| Powtórna wygrana po odtworzeniu stanu po zwycięstwie | brak ponownej pierwszej nagrody, nowa walka daje tylko łup powtórkowy |
| Dwie otwarte karty ulepszają ten sam przedmiot | jedna wygrywa, druga odświeża stan, brak ujemnego salda |
| Błędne hasło, ucięta kopia, nowszy schemat lub brak miejsca | poprzedni profil czytelny i niezmieniony |
| Odmowa wszystkich zgód | działają kampania, dziennik i lokalna kopia |
| Nowy build w trakcie walki bez sieci | dokończenie na starych regułach lub jawny bezkosztowy restart |

## 9. Rejestr ryzyk i decyzje przed realizacją

| Priorytet | Objaw | Zabezpieczenie i reakcja |
|---|---|---|
| Krytyczny | utrata danych WebKit lub zmiana hosta | regularny eksport poza aplikację, próby odtworzenia, stały origin. Po utracie bez kopii brak gwarancji odzyskania |
| Krytyczny | dostęp innego projektu do prywatnego dziennika | oddzielny origin, kontrola skryptów i ruchu sieciowego, żadnych realnych wpisów w repo |
| Krytyczny | podwójne XP albo utracona strona importu | unikatowe klucze, uzgadnianie przedziałów, potwierdzanie kursora po zapisie, powtarzalne testy awarii |
| Wysoki | różne daty na morzu i po zmianie strefy | granice UTC, stały kalendarz rozliczeń i przeliczanie obu dotkniętych tygodni |
| Wysoki | nowy SW i stary schemat | jawna aktualizacja, dwie generacje, blokada zapisu z przestarzałej karty |
| Wysoki | brak dostępu do HealthKit, odrzucenie lub wygasły podpis | działający wariant plikowy i ręczny, żadnej zależności podstawowej gry od dystrybucji Apple |
| Wysoki | presja na nadmierny trening | malejące korzyści, pułap tygodniowy, darmowe próby, równorzędny odpoczynek, brak kar i mnożników kalorii |
| Wysoki | zbyt drogie animacje lub brak praw | pierwsza pełna forma przed masową produkcją, warstwowe atlasy, rejestr praw, pomiary na urządzeniu |
| Średni | trudność zależy od sportu lub zwycięża spam | test 4 klas × 7 profili × 8 bossów, osobne próby graczy i korekta wzorców |
| Średni | plik XML za duży dla telefonu | limity, parser strumieniowy, anulowanie bez zapisu, mniejszy eksport jako alternatywa |

**Decyzja do zatwierdzenia.** Rozpocząć wyłącznie fazę I po akceptacji dokumentów. Projekt zakłada własne repozytorium, polską PWA, taktyczną walkę i opcjonalną warstwę natywną. Nazwa zdalnego repozytorium, widoczność oraz adres wdrożenia nie zostały ustalone. Nie włączono hostingu, integracji, zakupów ani dystrybucji.
