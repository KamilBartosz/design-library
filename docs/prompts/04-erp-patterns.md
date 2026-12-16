# Prompt #4: wzorce ERP i oddanie projektu

> Uruchom w nowym wątku w folderze projektu (wtedy działa MUI MCP z `.mcp.json`).

## Kontekst
Przeczytaj najpierw `CLAUDE.md` (Definition of Done) i `DESIGN.md`. Etapy 1–3 są gotowe i scalone (wersja 0.3.0): tokeny, motywy, gęstość, język, 8 komponentów (Button, TextField, Select, Checkbox, Switch, Chip, Alert, Dialog), Changelog. Produkcja: https://design-library-kappa.vercel.app. To ostatni etap MVP. Termin całości: **2026-12-16, 23:59**.

## Cel etapu
Dwa wzorce, które pokazują bibliotekę w realnym widoku ERP, i jeden widok, który je łączy:

1. **DataTable:** tabela z filtrami, na przykładzie listy zamówień.
2. **PageHeader:** nagłówek widoku.
3. **Widok „Lista zamówień”:** oba wzorce razem, jako story pokazowa.

## Kolejność i cięcia
Commituj po każdej części, żeby w każdej chwili dało się wydać to, co gotowe.

1. DataTable z paskiem filtrów.
2. PageHeader.
3. Widok „Lista zamówień”.
4. Przegląd przed oddaniem (zadanie 7).
5. Zaznaczanie wierszy i akcje zbiorcze.

Gdy brakuje czasu, tnij punkt 5, potem 3. Punktu 4 nie tnij. **Najpóźniej o 21:00 zatrzymaj nowe funkcje** i przejdź do weryfikacji, PR i przeglądu.

## Zadania
1. **Gałąź:** `feat/erp-patterns` od aktualnego `main`.
2. **Zależność:** `@mui/x-data-grid`, tylko wersja Community (MIT). API sprawdzaj przez MUI MCP. Ograniczenia Community, które wpływają na projekt:
   - wbudowany filtr przyjmuje tylko jeden warunek naraz (multi-filters to Pro), dlatego filtry robimy **własnym paskiem nad tabelą**,
   - strona ma maks. 100 wierszy, a paginacji nie da się wyłączyć,
   - przypinanie kolumn i wierszy to Pro: nie używać.
3. **DataTable (`src/patterns/DataTable/`):**
   - Cienkie opakowanie Data Grid: `rows`, `columns`, `loading`, `error`, stan pusty, sortowanie, paginacja. Style i domyślne propsy w motywie (`MuiDataGrid` w `src/theme/components.ts`), a nie w komponencie.
   - Wysokość wiersza z gęstości: `theme.tokens.density[theme.tokens.activeDensity]['table-row-height']` (36 / 52 px). Nie używaj wbudowanej gęstości Data Grid, bo przelicza wysokości po swojemu.
   - **Pasek filtrów** to osobny, prezentacyjny komponent (`FilterBar`): wyszukiwarka (TextField), Select ze statusem i magazynem (`emptyLabel`, np. „Wszystkie magazyny”), aktywne filtry jako usuwalne Chipy, „Wyczyść filtry”, liczba wyników. Stan filtrów trzyma aplikacja i przekazuje przez propsy. Filtrowanie danych przykładowych dzieje się w story, nie w komponencie.
   - Kolumny przykładu: numer zamówienia (link), kontrahent, data, magazyn, status (Chip `status`), wartość. Kwoty do prawej z `tabular-nums`. Formaty przez `formatDate` i `formatCurrency` z `src/i18n/`.
   - **Stany:** dane, ładowanie (skeleton), brak danych, brak wyników po filtrowaniu (inny tekst i akcja „Wyczyść filtry”), błąd (Alert z akcją „Ponów”).
   - Opcjonalnie: zaznaczanie wierszy i pasek akcji zbiorczych („Zaznaczono: 3”).
   - **Mobile (375 px):** strona nie przewija się w poziomie, przewija się sama tabela. Ukryj mniej ważne kolumny, filtry układają się jeden pod drugim.
4. **PageHeader (`src/patterns/PageHeader/`):** okruszki (linki z zewnątrz przez `component`), tytuł jako `h1`, opcjonalny status (Chip) i opis, akcje po prawej: jedna główna i najwyżej dwie drugorzędne. Na mobile akcje pod tytułem. Stories: lista, szczegóły dokumentu ze statusem, długi tytuł, bez akcji.
5. **Widok „Lista zamówień”:** story pod `ERP Patterns/Order list`, pełna szerokość (`layout: 'fullscreen'`), PageHeader + FilterBar + DataTable z działającym filtrowaniem. To pierwsza rzecz, którą powinien zobaczyć prowadzący: podlinkuj ją na stronie **Introduction**.
6. **Stories i dokumentacja:** jak w etapie 3 (szablon z `DESIGN.md`, sekcja 6, zasady z `npx storybook skills write-stories`, `play` z asercją dla filtrowania, czyszczenia filtrów i sortowania). Menu: `ERP Patterns`. Tag `new`. Dane przykładowe zmyślone i neutralne (np. „Kontrahent 01”), ok. 40 wierszy, stałe, bez losowania przy każdym renderze.
7. **Przegląd przed oddaniem:**
   - `CHANGELOG.md` (0.4.0), wersja w `package.json`, **Introduction** i `README.md` zgodne ze stanem faktycznym, łącznie z tym, czego nie ma (Icons, Figma, Mobile),
   - przeszukaj repo **i historię gita** pod kątem nazwy firmy, nazw systemów, danych osobowych i sekretów. Jeśli coś znajdziesz, pokaż mi i zapytaj, zanim cokolwiek zmienisz w historii,
   - otwórz produkcję i repo bez logowania i sprawdź, że działają.
8. **Weryfikacja:**
   - `npm run lint`, `npm run typecheck`, `npm run check-contrast`, `npm run build-storybook` bez błędów,
   - axe i `play` na wszystkich stories i stronach Docs w `light`, `dark` i obu gęstościach, przy 1280 i 375 px. W repo nie ma do tego skryptu: wystarczy tymczasowy (`playwright-core` + `axe-core`) poza repo,
   - klawiatura: filtry, sortowanie nagłówkiem, paginacja i zaznaczanie działają bez myszy,
   - przejrzyj zrzuty ekranu, nie tylko wyniki testów.
9. **Git:** Conventional Commits. **Zanim zrobisz push i otworzysz PR, zapytaj mnie o zgodę.** Merge tylko po mojej akceptacji.

## Poza zakresem
- Edycja w tabeli, eksport, grupowanie, zapisywanie widoków, pobieranie danych z API, DatePicker, Autocomplete.
- Paleta poleceń, Figma, logowanie, mobile (React Native).
- Nowe kolory. Nowy token tylko wtedy, gdy wzorzec bez niego nie działa: warstwa semantic lub component i wzmianka w podsumowaniu.

## Gotowe, gdy
- DataTable i PageHeader spełniają Definition of Done z `CLAUDE.md` (bez linku do Figmy),
- widok „Lista zamówień” działa: filtrowanie, sortowanie, stany puste,
- testy z punktu 8 przechodzą, a PR ma działający podgląd,
- przegląd przed oddaniem jest zrobiony,
- na koniec **krótkie podsumowanie**: link do PR i podglądu, co zrobione, czego nie i dlaczego, decyzje do podjęcia przeze mnie.

## Uwagi z poprzednich etapów
- **Kolory MUI:** `primary` = akcja główna (czarna), `secondary` = neutralny, `accent` = kolor marki. Pomarańcz nie może konkurować z akcją główną, także jako tło zaznaczonego wiersza.
- `theme.spacing(1)` = 4 px. `borderRadius: 2` w `sx` = 8 px. Tokeny bez odpowiednika w MUI są w `theme.tokens`.
- Komponenty używają `forwardRef`, bo zespół ma jeszcze React 18.
- Język: teksty Data Grid są w `@mui/x-data-grid/locales` (`plPL`, `enUS`), dołącz je w `createAppTheme` obok locale MUI. Polskie tłumaczenie jest niepełne (149 z 303 tekstów), więc sprawdź teksty widoczne w tabeli i brakujące uzupełnij w `src/i18n/`.
- Tabelę propsów ogranicza `ownProps` (`.storybook/ownProps.ts`), a na stronie Docs wyświetla `PropsTable` (`src/docs/PropsTable.tsx`).
- Strony z `<Meta of={…} />` nie mają tagu `autodocs`. Tabele Markdown w MDX nie działają, używaj `DocsTable`.
- Stories stanu hover: `parameters.pseudo`. Stories focusu: klasa `Mui-focusVisible`.
- Storybook 11 czyta kolejność menu z `storySorts` w `.storybook/main.ts`.
- Pliki mają końce linii CRLF, a na komputerze nie ma Pythona: skrypty pomocnicze pisz w Node.
- Zajęty port 6006 to zwykle serwer innego wątku. Nie zatrzymuj go, uruchom własny na innym porcie.
