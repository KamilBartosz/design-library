# Prompt #5: biblioteka w Figmie

> Uruchom w nowym wątku w folderze projektu, z podłączonym konektorem Figmy.

## Kontekst
Przeczytaj najpierw `CLAUDE.md` i `DESIGN.md` (sekcja 2: nazwy i kolekcje). MVP jest gotowe i wydane (wersja 0.4.0): tokeny, 8 komponentów, 3 wzorce i widok „Lista zamówień”. Produkcja: https://design-library-kappa.vercel.app.

Ten etap jest dodatkiem. Nie może zepsuć tego, co działa na produkcji.

## Cel etapu
Biblioteka w Figmie, która odpowiada kodowi 1:1: te same nazwy, wartości, warianty i stany. Makieta złożona z niej wygląda jak widok w Storybooku.

**Źródłem prawdy jest kod.** Jeśli Figma i kod się różnią, popraw Figmę. Błąd znaleziony w kodzie opisz w podsumowaniu, nie poprawiaj go przy okazji.

## Decyzje już podjęte
- Komponenty budujemy **od zera na własnych zmiennych**. Darmowy zestaw MUI nie ma zmiennych, a pełny jest płatny. Nie importuj go do pliku.
- W pliku jest tylko to, co istnieje w kodzie. Żadnych komponentów na zapas.
- Plik powstaje na prywatnym koncie z licencją edukacyjną. Później zostanie przeniesiony.

## Krok 0: zanim cokolwiek powstanie
1. Sprawdź przez `whoami`, które konto jest połączone. Wypisz zespoły i plany (bez adresu e-mail) i **zapytaj mnie, w którym zespole utworzyć plik**. Nigdy nie twórz go w zespole firmowym. Jeśli konta edukacyjnego nie widać, zatrzymaj się.
2. Przed pierwszym użyciem narzędzi Figmy wczytaj skille `figma-use`, `figma-create-new-file` i `figma-generate-library`.
3. Utwórz plik „Design Library” i sprawdź na małej próbie, że jedna kolekcja przyjmuje **dwa tryby**. Bez tego light/dark nie zadziała: zatrzymaj się i napisz, co wybrać.
4. Sprawdź, czy plan pozwala publikować bibliotekę. Jeśli nie, komponenty i makieta zostają w jednym pliku.

## Kolejność i punkty kontrolne
1. Zmienne i style.
2. Button. **Tu się zatrzymaj: pokaż mi zrzut i link, poczekaj na akceptację.** Pozostałe komponenty powstają według tego samego schematu.
3. TextField, Select, Checkbox, Switch, Chip, Alert, Dialog.
4. Wzorce i makieta „Lista zamówień”.
5. Linki między Storybookiem a Figmą, dokumentacja.

Gdy brakuje czasu, tnij od końca, ale punkt 5 zrób dla tych komponentów, które są gotowe.

## Zadania
1. **Zmienne.** Wartości czytaj z `src/tokens/` skryptem w Node (`global`, `semanticRefs`, `componentTokens`, `density`), nie przepisuj ich ręcznie. Nazwy jak w kodzie, z `/` zamiast kropki: `color/text/primary`.

   | Kolekcja | Tryby | Zawartość |
   |---|---|---|
   | Primitives | jeden | kolory, odstępy, zaokrąglenia, grubości linii, fonty |
   | Semantic | Light, Dark | role kolorów jako **aliasy** do Primitives, nie wpisane wartości |
   | Component | Light, Dark, jeśli potrzebne | wyjątki z `src/tokens/component.ts`, jako aliasy do Semantic |
   | Density | Compact, Comfortable | wysokości pól, przycisków, chipów i wierszy |

   - Ustaw zakresy użycia (scopes): kolory tekstu tylko dla tekstu, odstępy tylko dla odstępów itd.
   - Primitives ukryj przed publikacją. Projektant wybiera tylko z Semantic, Component i Density.
   - Wariant A (pomarańczowe akcje) pomiń: służy tylko do porównania w Storybooku.
2. **Style tekstu i cieni.** Typografia według skali z `global.ts` (Roboto, Roboto Mono). Cienie 1–4: w dark cienia nie ma, więc jego kolor podepnij pod zmienną, która w trybie Dark jest przezroczysta. Takich zmiennych nie ma w kodzie: zaznacz to w opisie i w podsumowaniu.
3. **Komponenty.** Jeden zestaw wariantów na komponent.
   - Warianty i stany jak w stories (`src/components/*/*.stories.tsx`), a nazwy właściwości jak propsy: `variant`, `color`, `size`, `disabled`, `error`, `readOnly`, `loading`.
   - Stany z interakcji (default, hover, focus) to jedna właściwość `state`.
   - Teksty i ikony jako właściwości komponentu (text, boolean, instance swap), a nie osobne warianty.
   - Auto layout wszędzie. Kolory, odstępy, zaokrąglenia i wysokości **tylko ze zmiennych**. Gęstość przełącza tryb zmiennych, a nie wariant.
   - Nie twórz wszystkich kombinacji. Jeśli zestaw przekroczy ok. 60 wariantów, zaproponuj podział i zapytaj.
   - Focus: obrys 2 px z `color/border/focus`, z tym samym odstępem co w kodzie.
   - W opisie komponentu: jedno zdanie „kiedy używać” ze strony Docs i link do Storybooka.
   - Ikony: tylko te, których używają komponenty, z zestawu Material Icons.
4. **Wzorce.** PageHeader i FilterBar z instancji komponentów. DataTable uproszczona: nagłówek, wiersz, komórki (tekst, link, status, kwota), stopka oraz stany: ładowanie, brak danych, brak wyników, błąd.
5. **Makieta „Lista zamówień”** w szerokości 1280 i 375 px, wyłącznie z instancji. Pokaż ją w Light/Comfortable i Dark/Compact. Dane takie same jak w `src/patterns/OrderList/orders.ts`.
6. **Układ pliku:** strony Cover, Foundations, Components, Patterns, Example. Na Cover nazwa, wersja i link do Storybooka. Bez nazwy firmy, logo firmy i nazw systemów.
7. **Linki w Storybooku** (gałąź `feat/figma-links`):
   - `parameters.design` w stories i addon `@storybook/addon-designs`, jeśli działa z zainstalowaną wersją Storybooka. Jeśli nie, wystarczy zwykły link na stronie Docs.
   - Sekcja **Figma** na stronach Docs według szablonu z `DESIGN.md` (sekcja 6, punkt 10).
   - Linkuj do konkretnego komponentu (`node-id`), nie do całego pliku.
   - Zaktualizuj Introduction i README (znika „Figma” z listy braków), `CHANGELOG.md` i wersję w `package.json` (0.5.0). Zapisy z `[Unreleased]` przenieś do 0.5.0.
8. **Zasada aktualizacji** w `DESIGN.md`: kolejność zmian (kod, potem Figma), kto je robi i jak sprawdzić zgodność.

## Weryfikacja
- **Zmienne:** odczytaj je z Figmy i porównaj skryptem z `src/tokens/`: liczba, nazwy i wartości w obu trybach. Wynik podaj w podsumowaniu.
- **Brak wpisanych wartości:** sprawdź skryptem, że komponenty nie mają kolorów, odstępów ani zaokrągleń bez zmiennej. Wyjątki wypisz.
- **Wygląd:** porównaj zrzuty z Figmy ze zrzutami ze Storybooka dla każdego komponentu w Light i Dark oraz w obu gęstościach. Przejrzyj je, nie tylko zrób.
- **Wymiary:** wysokości pól, przycisków, chipów i wierszy zgodne z `density.ts`.
- **Kod:** `npm run lint`, `npm run typecheck`, `npm run check-contrast` i `npm run build-storybook` bez błędów.
- **Linki:** działają w obie strony w oknie prywatnym, bez logowania.

## Zgody
Zapytaj mnie, zanim:
- utworzysz plik (konto i zespół),
- opublikujesz bibliotekę,
- zrobisz push, PR lub merge.

Udostępnianie pliku przez link ustawiam sam. Powiedz mi, kiedy to zrobić i jakie uprawnienie wybrać (tylko podgląd).

## Poza zakresem
- Nowe komponenty i wzorce, zmiany wyglądu w kodzie.
- Code Connect, automatyczna synchronizacja tokenów, strona Icons, komponenty mobilne.
- Prototypowanie i animacje.

## Gotowe, gdy
- zmienne w Figmie zgadzają się z kodem w 100%, a przełączenie trybu zmienia motyw i gęstość całej makiety,
- 8 komponentów ma warianty i stany ze Storybooka,
- makieta „Lista zamówień” zgadza się z widokiem w Storybooku,
- każdy komponent i wzorzec ma link do Figmy, a plik otwiera się bez logowania,
- na koniec **krótkie podsumowanie**: link do pliku, PR i podglądu, co zrobione, czego nie i dlaczego, różnice między Figmą a kodem, decyzje do podjęcia przeze mnie.

## Uwagi z poprzednich etapów
- **Kolory:** `primary` = akcja główna (czarna), `secondary` = neutralny, `accent` = kolor marki. Pomarańcz nie może konkurować z akcją główną.
- Część wyglądu nie wynika z samych tokenów, tylko z `src/theme/components.ts` (np. pole tylko do odczytu, Switch, focus). Czytaj ten plik razem ze zrzutem ze Storybooka.
- `theme.spacing(1)` = 4 px.
- Pliki mają końce linii CRLF, a na komputerze nie ma Pythona: skrypty pomocnicze pisz w Node.
- Folder `Logo/` nie jest w repo: nie dodawaj go do commita bez pytania.
- Zajęty port 6006 to zwykle serwer innego wątku. Nie zatrzymuj go, uruchom własny na innym porcie.
