# Faza II · Dziennik i rozwój · 0.3.0

## Jak zapisać trening

W Treningu dotknij nazwy planu. Ołówek edytuje szablon. Nowy plan pozwala dodać własne ćwiczenia. Każde ćwiczenie ma własną konwencję obciążenia. Wybierz liczbę powtórzeń i ewentualnie ciężar, RPE lub RIR. Po zatwierdzeniu serii rusza licznik odpoczynku, domyślnie 90 sekund. Kliknięcie serii z poprzedniego treningu wypełnia formularz, bez automatycznego zapisu. Można poprawić lub usunąć serię w szkicu.

Zapisane serie pozostają na urządzeniu po zamknięciu. Niezatwierdzony tekst w formularzu nie jest częścią szkicu. Timer liczy do wskazanej chwili, bez powiadomień w tle. Wybierz Podsumuj trening, popraw godzinę i liczbę minut, następnie Zakończ i zapisz. Tylko ostatnia operacja przyznaje XP i zamyka szkic. W historii znajdziesz zapis serii i czas. Po zakończeniu edytuje się datę i czas, same serie pozostają zapisem historycznym.

| Plany | Serie i licznik |
| --- | --- |
| ![Plany](screens/plans.webp) | ![Serie](screens/sets.webp) |

## Zasady rozwoju

Każdy poziom powyżej pierwszego daje dwa punkty kierunkowe obok bazowego przyrostu cech. W tej wersji pula jest automatycznie rozdzielana metodą największych reszt według udziału sportów w całej historii premiowanej XP. Premia tygodniowa podnosi XP i nie zmienia wag sportów. Minuty powyżej limitu nie zwiększają wpływu danego sportu. Profil siłowy daje proporcje 70% siły i 30% witalności, bieg 60% wytrzymałości i 40% zwinności. Pozostałe profile według GDD. To uproszczenie względem naliczania od każdego progu z osobna. Widok rekordu oddziela ciężar na hantel od łącznego. Kluczem jest nazwa i konwencja. Rozgrzewki nie liczą się do rekordów. Ciężar, liczba powtórzeń i ocena wysiłku nie zwiększają XP.

Wstrzymanie planu ukrywa przyciski rozpoczynania sesji. Zachowuje wpisy, poziom i zasady zmian formy. Brak farmienia podczas nieobecności.

## Import i bezpieczeństwo

Wybierz w Treningu plik CSV UTF-8 z przecinkiem lub średnikiem albo tablicę obiektów JSON o tych samych kluczach. Format jest przeznaczony dla lokalnej strefy profilu. Przykład wymaga daty z dozwolonego okresu.

~~~csv
day,sport,minutes,at
2026-12-24,0,45,10:00
2026-12-24,2,20,16:30
~~~

Kody 0 siłowy, 1 bieganie, 2 spacer, 3 rower, 4 pływanie, 5 mobilność, 6 inny. Obowiązują limity 5 MB i 10 000 wierszy. Sprawdź podsumowanie przed zatwierdzeniem. Identyczne wiersze z tą samą datą, godziną, sportem i czasem są pomijane. Zmiana godziny bez nakładki może wyglądać jak nowa aktywność. Konflikt przedziałów oznacza odrzucenie partii do poprawienia. Dane z pliku nie są automatycznie aktualizowane po zmianie źródła.

Godziny wpisuje się w strefie ustalonej przy tworzeniu profilu. Czas to podana liczba minut. Wpis przekraczający północ dzieli się na dwie niezależne pozycje, z seriami przy pierwszej. Suma bez godziny może wystąpić tylko raz na sport w dniu. Przy innych sportach bez pełnych godzin użytkownik potwierdza brak powtórzeń. Granica historyczna to 14 dni przed założeniem profilu. Brak importu Apple Health XML, automatycznej zmiany stref, rozróżnienia powtórzonej godziny przy zmianie czasu i synchronizacji z zegarkiem.

Wewnętrzny format profilu 2 przechowuje plany, szkic i serie. Schemat tabel IndexedDB pozostaje bez zmian. Format 1 jest odczytywany z domyślnymi planami i utrwalany jako 2 przy kolejnym zapisie. Przed aktualizacją zachowaj szyfrowaną kopię. Stara wersja aplikacji nie otworzy nowej kopii. Pliki kopii większe niż 5 MB nie są obecnie obsługiwane przy przywracaniu.

## Kontrola wersji

- Build produkcyjny i kontrola typów przeszły. Vitest 38/38, w tym odtworzenie szyfrowanej kopii formatu 1, próba błędnego hasła, kopia szkicu, import dziesięciokrotny, północ, limity, rekordy i formy postaci.
- Chromium i WebKit na Linuksie przeszły scenariusz dodania serii, zamknięcia strony, wznowienia offline z timerem, powtórzenia serii, zatwierdzenia jednej sesji i porównania z poprzednią. Przy uruchomionym preview uruchom node training-smoke.mjs.
- W obu silnikach sprawdzono migrację zapisu utworzonego w 0.2.0 na tym samym origin, eksport i import, 10 ponownych otwarć offline oraz osiem portretów. Chromium uruchomił się po symulowanej niepełnej aktualizacji.
- Brak potwierdzenia na fizycznym iPhonie. Przed rejsem wymagają próby instalacja z Safari, start z ikony, klawiatura dziesiętna, praca timera po blokadzie, zapis pliku oraz odtworzenie po aktualizacji.

## Co dalej

Faza III powinna zacząć się od kontrolowanego przez gracza pojedynku szkoleniowego z Łuskowcem, z jawnym zamiarem przeciwnika, odnowieniem staminy i zapisem każdej tury. Następnie drugi przeciwnik i dwufazowy Pożeracz Dżungli. Walka ma pozostać niezależna od XP fizycznego.
