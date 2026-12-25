# Raport 0.1.0 · Faza I i ręczny wpis z fazy II

Aktualizacja decyzji projektowych nadrzędna wobec GDD i TDD. Budżet obowiązkowy 0 zł. Bez natywnego klienta, subskrypcji, kont i API. Użytkownik rejestruje aktywność samodzielnie. Natywny wariant fazy V wypada z planu. Ewentualny import plikowy ma pozostać bezpłatny.

## Postęp i forma

Forma to wskaźnik regularności 0–100 w grze, niezależny od ewolucji. Start 50. Każdy dzień z dodatnią liczbą minut daje 5 punktów. Dwie kolejne pełne doby kalendarzowe odpoczynku są neutralne. Trzecia i każda dalsza zakończona pusta doba odejmuje 2. Bieżący dzień nie odejmuje nic. Po ponownym otwarciu liczy się cała historia, również dni bez uruchamiania. Brak farmienia. Forma nie zmniejsza stałych cech ani poziomu. W planie decyzja o wpływie na animację postawy. Pierwszy zaległy wpis może przesunąć początek naliczania wstecz do 14 dni przed utworzeniem profilu.

Każdy dzień i sport mają jedną edytowalną sumę minut. XP fizyczne zgodne z malejącymi korzyściami oraz limitami GDD. Na razie wszystkie cechy rosną o 1 przy awansie. Profil i jego strefa czasowa, historia, numer formatu i rewizja są utrwalane razem w IndexedDB. Kopia zawiera źródła do odtworzenia wyniku. Format 1, AES-GCM, PBKDF2, losowe IV i sól. Błędne wersje odrzucane, migracja do wersji 2 będzie potrzebna przy pierwszej zmianie schematu.

## Testy faktyczne

- Build produkcyjny i kontrola typów przeszły. 10/10 testów Vitest.
- Chromium i WebKit na Linuksie, 430 × 932. W obu silnikach wpis 30 minut, 60 XP, 55 formy, eksport z hasłem, usunięcie, przywrócenie i po 10 otwarć nowych stron w tym samym profilu offline. Paczka serwowana w podkatalogu.
- Chromium po symulowanej niekompletnej aktualizacji SW zachował poprzedni działający build offline. Powtórzenie przez node interrupted.mjs po buildzie.
- Podgląd HTML w Chromium 320 px przyjął wpis. Nie zastępuje testu instalacji.
- Aktualne zrzuty 0.2.0 · [Chromium](screens/chromium.webp) i [WebKit](screens/webkit.webp).

## Ograniczenia i ryzyka

Brak testu na fizycznym iPhonie, po restarcie systemu i po tygodniu bez sieci. Nie przetestowano instalacji z Safari ani zachowania kopii przy małej ilości pamięci. Przeglądarka może usunąć dane. Zmiana origin lub przejście z pliku HTML na hosting wymaga kopii. Domyślna aktywacja nowego SW po zamknięciu kart. Brakuje jawnego monitu aktualizacji i przywracania wcześniejszego schematu.

Obraz to statyczna ilustracja pierwszej postaci. Atlas świata i ekwipunek są podglądami. Brak walk, łupów, animacji, klas, zmian modeli i automatycznego odczytu zdrowia. Różne sporty mogą dublować czas, jeśli użytkownik ręcznie wpisze te same minuty. Na dziś brak potwierdzonego błędu blokującego wykonane scenariusze.

## Etap następny

W fazie II dodać szybki dziennik A/B/C, serie, powtórzenia, ciężar na hantel lub łącznie, RIR lub RPE, timer, historię wyników, godziny sesji i uzgadnianie nakładek. Przed wprowadzeniem nowego schematu sprawdzić przejście z wersji 1 i odzyskiwanie starej kopii. Do testu na telefonie potrzebny będzie osobny adres HTTPS.
