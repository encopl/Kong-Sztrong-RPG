# Kong Sztrong RPG · 0.3.0

## Dziennik treningowy

[Instrukcja, zrzuty, format importu i testy](docs/Faza-II.md). W zakładce Trening można rozpocząć jeden z trzech edytowalnych planów, utworzyć własny lub zapisać krótki wpis bez serii. Postępy są przechowywane lokalnie.

## Ewolucja bohatera

Każdy z ośmiu etapów ma własną ilustrację. Wyświetlany portret zależy od poziomu zdobytego przez aktywność. Spadek formy nie cofa wieku Konga. Na karcie postaci widać aktualny etap i następny próg. Ikona instalacji zawsze przedstawia małego Konga. To statyczne portrety. Wyposażenie widoczne na późniejszych ilustracjach jest częścią grafiki.

| 1–9 · Młody | 10–24 · Dziki | 25–39 · Wojownik | 40–54 · Alfa |
|---|---|---|---|
| ![Maluch](public/kong-0.webp) | ![Młodzik](public/kong-1.webp) | ![Wojownik](public/kong-2.webp) | ![Alfa](public/kong-3.webp) |

| 55–69 · Berserker | 70–89 · Tytan | 90–109 · Pradawny | 110–120 · Sztrong |
|---|---|---|---|
| ![Berserker](public/kong-4.webp) | ![Tytan](public/kong-5.webp) | ![Pradawny](public/kong-6.webp) | ![Król](public/kong-7.webp) |

[Widok telefonu w WebKit](docs/screens/webkit.webp) · [Chromium](docs/screens/chromium.webp)

Zmiana nie wymaga migracji zapisów z 0.1.0. Wszystkie portrety trafiają do pamięci offline. Testy jednostkowe obejmują pełny zakres 1–120 i zachowanie postaci po odpoczynku.

## Funkcje

Pierwszy grywalny fragment polskiej PWA. Projekt jest niezależny. Nie wymaga konta, serwera API, płatnej integracji ani Apple Health. Wersja przeglądarkowa zapisuje dane lokalnie w IndexedDB. Zrób kopię w ustawieniach przed zmianą przeglądarki, hosta lub usunięciem aplikacji.

## Uruchomienie

Po wykonaniu npm ci i npm run build powstaje katalog dist. Na hostingu statycznym HTTPS umieść zawartość tego katalogu w jednym folderze, z index.html na jego pierwszym poziomie. Użyj osobnego origin dla prywatnych wpisów. Nie wysyłaj plików kopii do repozytorium. Na iPhonie otwórz adres przez Safari, wybierz Udostępnij i Do ekranu początkowego. Uruchom z ikony online, sprawdź status w ustawieniach, zamknij, włącz tryb samolotowy i otwórz ponownie. Status sprawdza aktualny cache, nie gwarantuje zachowania danych przez system.

Wersja HTML do podglądu nie instaluje service workera i nie współdzieli zapisów z wdrożeniem. Otwórz ją w przeglądarce z obsługą JS i IndexedDB. Podgląd w aplikacji Pliki może nie obsłużyć skryptów.

## Rozwój i testy

Node 24. Polecenia w katalogu projektu.

- npm ci
- npm run dev do pracy nad interfejsem
- npm test do kontroli zasad
- npm run build do utworzenia paczki z cache
- npm run preview do lokalnego testu wydania
- npx playwright install --with-deps chromium webkit oraz npm run smoke w drugim terminalu przy działającym preview. Zmienne URL i CHROME pozwalają wskazać inny serwer i plik wykonywalny Chromium.
- node preview.mjs podglad.html po buildzie generuje samodzielny podgląd.

Zasady wydania i ograniczenia są w [raporcie](docs/Faza-I.md). Dokumenty GDD i TDD opisują szerszy plan. Kod i media z tego repozytorium nie pochodzą z wcześniejszych projektów. Portrety stworzono dla tej gry z użyciem generatora obrazów. Ikony Lucide i lokalne fonty Inter i Cinzel są objęte własnymi licencjami w public/NOTICE.txt.
