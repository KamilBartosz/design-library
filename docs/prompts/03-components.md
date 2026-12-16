# Prompt #3: komponenty, gęstość, język, changelog

> Uruchom w nowym wątku w folderze projektu (wtedy działa MUI MCP z `.mcp.json`).

## Kontekst
Przeczytaj najpierw `CLAUDE.md` (Definition of Done) i `DESIGN.md` (sekcje 2–7). Etapy 1 i 2 są gotowe i scalone: Storybook 11, MUI v9, tokeny w 3 warstwach (`src/tokens/`), motywy `light`, `dark` i `light - wariant A` (`src/theme/`), strony Foundations, Button bez pełnej dokumentacji. Produkcja: https://design-library-kappa.vercel.app. To etap 3 z priorytetów MVP. Termin całości: **2026-12-16, 23:59**, a po tym etapie są jeszcze wzorce ERP (etap 4), więc idź prosto do celu.

## Cel etapu
8 komponentów z dokumentacją: **Button, TextField, Select, Checkbox, Switch, Chip, Alert, Dialog**. Do tego przełączniki gęstości i języka w toolbarze oraz strona Changelog.

## Kolejność i cięcia
Rób w tej kolejności i commituj po każdej części, żeby w każdej chwili dało się wydać to, co gotowe.

1. Gęstość (zadanie 2).
2. TextField, Select, Checkbox, Switch.
3. Button (uzupełnienie), Chip, Alert, Dialog.
4. Strona Changelog i badge.
5. Przełącznik języka.

Gdy brakuje czasu, tnij od końca listy. Nie tnij jakości komponentów już zaczętych: lepiej 6 skończonych niż 8 połowicznych.

## Zadania
1. **Gałąź:** `feat/components` od aktualnego `main`.
2. **Gęstość compact / comfortable:**
   - `createAppTheme` przyjmuje gęstość i ustawia wysokości z tokenów `density.*` (pole 32/40, wiersz tabeli 36/52) przez `components` w motywie. Komponenty nie znają gęstości.
   - Sprawdź w MUI MCP strony „Density” i „Enhance density” (ta druga jest oznaczona jako eksperymentalna: oceń, czy warto, w razie wątpliwości zwykłe overrides).
   - Przyciski mają tę samą wysokość co pola, żeby równo stały w jednym wierszu formularza.
   - Cel kliknięcia min. 24×24 px (WCAG 2.2, 2.5.8) także w compact.
   - Domyślna gęstość: `comfortable`. W toolbarze nowy przełącznik (`globalTypes`). `withThemeFromJSXProvider` wybiera tylko z listy gotowych motywów, więc prawdopodobnie trzeba własnego dekoratora, który łączy motyw i gęstość. Przełącznik motywu ma działać bez zmian.
3. **Komponenty w `src/components/<Name>/`** (`Name.tsx`, `Name.stories.tsx`, `Name.mdx`, `index.ts`):
   - Cienkie opakowania MUI: domyślne propsy i warianty. Style w motywie, a nie w komponencie. API MUI v9 przez MUI MCP, nie z pamięci.
   - **Button:** dopisz dokumentację i brakujące stany. Kolor `error` dla akcji niszczących.
   - **TextField:** etykieta, tekst pomocniczy, błąd, wymagane, disabled, **read-only** (wyraźnie inne niż disabled: tekst czytelny, bez wyglądu pola do edycji), ikona lub jednostka na początku i końcu, wieloliniowe, liczby do prawej z `tabular-nums`.
   - **Select:** te same stany co TextField, opcje przez props `options`, stan pusty, pozycja „brak wyboru”.
   - **Checkbox** i **Switch:** z etykietą, checked, indeterminate (Checkbox), disabled, błąd (Checkbox). Switch włączony używa `accent.strong`, nie `accent.default` (kontrast 3:1). Opisz, kiedy Checkbox, a kiedy Switch (Switch działa od razu, bez „Zapisz”).
   - **Chip:** zwykły, usuwalny, klikalny oraz wariant `status` (`draft`, `pending`, `approved`, `rejected`, `archived`) z `theme.tokens.color.status.*`. Status zawsze z tekstem.
   - **Alert:** success, warning, error, info z tokenów `feedback.*` (`bg`, `border`, `text`, `icon`), z tytułem, akcją i zamykaniem.
   - **Dialog:** tytuł, treść, akcje. Przykłady: potwierdzenie, formularz, akcja niszcząca. Radius `lg`, focus wraca po zamknięciu, Esc zamyka. Na mobile pełna szerokość.
4. **Stories:** uruchom najpierw `npx storybook skills write-stories` i trzymaj się tych zasad. Osobna story na każdy stan z Definition of Done. Interaktywne komponenty (Select, Checkbox, Switch, Dialog) mają `play` z asercją. Treści przykładów po polsku i neutralne: zamówienia, magazyn, faktury, zero prawdziwych danych.
5. **Dokumentacja MDX** według szablonu z `DESIGN.md`, sekcja 6. Krótko: konkretne „używaj / nie używaj”, bez oczywistości. Punkt „Figma” pomiń, dopóki nie ma odpowiednika. MDX podpięty do stories przez `<Meta of={…} />`, bez tagu `autodocs` na tej samej stronie.
6. **Strona Changelog** w menu: czyta `CHANGELOG.md`, nie kopiuje treści. **Badge:** sprawdź, jak Storybook 11 pokazuje tagi `new` / `updated` w menu. Jeśli wymaga to dodatkowego addonu, najpierw sprawdź, czy wspiera wersję 11.
7. **Język:** przełącznik pl-PL / en-US w toolbarze, który ustawia locale MUI (teksty wbudowane w komponenty) i prosty słownik w `src/i18n/` dla tekstów samej biblioteki (np. „Zamknij”, „Brak opcji”). Formaty dat i liczb przez `Intl`, jako małe funkcje. Dokumentacja zostaje po polsku. Komponenty przyjmują teksty przez propsy.
8. **Introduction** i **CHANGELOG.md:** zaktualizuj opis menu i toolbara, dodaj wpis `0.3.0`.
9. **Kontrast:** nowe pary tekst/tło dopisz do `src/tokens/contrast.ts`.
10. **Weryfikacja:**
    - `npm run lint`, `npm run typecheck`, `npm run check-contrast`, `npm run build-storybook` bez błędów;
    - axe bez naruszeń na wszystkich stories i stronach Docs w `light`, `dark` i obu gęstościach;
    - klawiatura: Select, Checkbox, Switch i Dialog da się obsłużyć bez myszy, focus zawsze widoczny;
    - szerokość 375 px bez przewijania strony w poziomie;
    - przejrzyj zrzuty ekranu, nie tylko wyniki testów.
11. **Git:** Conventional Commits. **Zanim zrobisz push i otworzysz PR, zapytaj mnie o zgodę.** Po zgodzie: PR do `main` i link do podglądu Vercela. Merge tylko po mojej akceptacji.

## Poza zakresem
- Tabela z filtrami i nagłówek widoku (etap 4), ikony, DatePicker, Autocomplete.
- Nowe kolory i zmiany tokenów bez potrzeby. Jeśli komponent wymaga nowego tokenu, dodaj go w warstwie semantic lub component i napisz o tym w podsumowaniu.

## Gotowe, gdy
- 8 komponentów spełnia Definition of Done z `CLAUDE.md` (bez linku do Figmy),
- gęstość i motyw przełączają się niezależnie od siebie,
- strona Changelog i przełącznik języka działają,
- wszystkie testy z punktu 10 przechodzą, a PR ma działający podgląd,
- na koniec **krótkie podsumowanie**: link do PR i podglądu, co zrobione, czego nie i dlaczego, decyzje do podjęcia przeze mnie.

## Uwagi z etapów 1 i 2
- `theme.spacing(1)` = 4 px (nie 8), a numer tokenu to mnożnik: `space.8` = `theme.spacing(8)` = 32 px. `borderRadius: 2` w `sx` = 8 px.
- `palette.secondary.main` to `#F47521`. Nie używaj go jako koloru tekstu ani cienkich linii na jasnym tle (2.8:1): służą do tego `accent.text` i `accent.strong`.
- Tokeny bez odpowiednika w MUI są w `theme.tokens` (`color`, `density`, `radius`).
- Storybook 11 czyta kolejność menu z `storySorts` w `.storybook/main.ts`, nie z `preview.tsx`.
- Wartości w toolbarze: tylko litery, cyfry, spacja, `_` i `-`. Inne znaki psują linki.
- Dekoratory działają tylko na stories, więc tekst stron MDX zostaje na jasnym tle także w trybie dark.
- Tabele Markdown w MDX nie renderują się bez `remark-gfm`. W etapie 2 tabele są w JSX (`DocsTable` w `src/docs/foundations/shared.tsx`).
- Dev server: zajęty port 6006 to zwykle serwer innego wątku. Nie zatrzymuj go, uruchom własny na innym porcie.
- TypeScript 6, nie 7. MUI v9 nie ma system props na `Stack` (`alignItems` → `sx`). Nie używaj API dostępnych tylko w React 19.
- Proste, powtarzalne kroki (np. MDX według gotowego wzoru) możesz zlecać tańszym modelom, zgodnie z `CLAUDE.md`. Pierwszy komponent zrób sam jako wzór.
