# Prompt #2: tokeny, motyw MUI, strony Foundations

> Uruchom w nowym wątku w folderze `C:\dev\ProductLabAI_FinalProjectDEV` (wtedy działa MUI MCP z `.mcp.json`).

## Kontekst
Przeczytaj najpierw `CLAUDE.md` i `DESIGN.md` (sekcja 2: tokeny, paleta, typografia, spacing, radius, elevation, gęstość). Etap 1 jest gotowy: szkielet, Storybook 11, MUI v9, tymczasowy motyw w `src/theme/theme.ts`, Button, deploy na Vercelu (https://design-library-kappa.vercel.app). To etap 2 z priorytetów MVP. Termin: **2026-12-16, 23:59**, więc idź prosto do celu.

## Cel etapu
Tokeny w 3 warstwach (global → semantic → component) jako jedno źródło prawdy, motyw MUI light/dark zbudowany wyłącznie z tokenów i strony **Foundations** w Storybooku, które te tokeny pokazują.

## Zadania
1. **Gałąź:** `feat/tokens-theme` od `main`. Pracuj na niej, na końcu PR (Vercel zrobi podgląd).
2. **API MUI v9 sprawdzaj przez MUI MCP** (`createTheme`, `colorSchemes`/`cssVariables`, `components` overrides, augmentacja typów palety i typografii). Nie z pamięci.
3. **Tokeny w `src/tokens/`** (JSON lub TS `as const`, wybierz i uzasadnij krótko):
   - `global`: skala orange 50–900 wokół `#F47521` (`orange.500`), neutral 50–900 (chłodne szarości, `neutral.900` ≈ `#1D1D1F`), zielony, bursztynowy, czerwony, niebieski; spacing `0…12` (0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64), radius, elevation 0–4, motion, typografia (Roboto, Roboto Mono, skala z DESIGN.md).
   - `semantic` z trybami **light** i **dark**: `color.bg.*`, `color.text.*`, `color.border.*`, `color.action.primary|secondary|neutral.*`, `color.accent.*`, `color.feedback.success|warning|error|info.*`, `color.status.*` (draft, pending, approved, rejected, archived).
   - `component`: tylko gdy potrzebny wyjątek (np. `button.*`). Na start może być prawie pusty.
   - gęstość: `density.compact` / `density.comfortable` (wysokość pola 32/40, wiersz tabeli 36/52). Przełącznik w toolbarze przyjdzie w etapie 3, ale tokeny już tu.
   - Nazwy jak w DESIGN.md (`color.text.primary`), żeby dało się je 1:1 przenieść do zmiennych Figmy (`color/text/primary`).
4. **Kontrast WCAG 2.2 AA:** napisz mały skrypt/test (np. `scripts/check-contrast.ts` lub funkcja w testach), który liczy kontrast kluczowych par semantic (tekst/tło, `action.*.on`/`action.*.default`, feedback text/bg, focus/tło) w obu trybach i wypisuje tabelę. Popraw wartości, które nie przechodzą (tekst ≥ 4.5:1, UI i focus ≥ 3:1). Error musi być wyraźnie odróżnialny od pomarańczu.
5. **Motyw w `src/theme/`** zbudowany wyłącznie z tokenów semantic (zero surowych kolorów w motywie):
   - mapowanie: `palette.primary` ← `action.primary` (wariant B: prawie czarny), `palette.secondary` ← `accent`, `error/warning/info/success` ← `feedback`, `text`, `background`, `divider`; `typography`, `spacing` (baza 4px), `shape.borderRadius`, `shadows` z elevation, `transitions` z motion;
   - light i dark (sprawdź w MUI MCP, czy lepiej `colorSchemes` + CSS variables, czy dwa motywy; dekorator Storybooka musi dalej przełączać motyw z toolbara);
   - globalny focus-visible: `color.border.focus`, 2 px;
   - **wariant A** (pomarańczowe akcje `orange.700`) jako drugi motyw do porównania: zmienia tylko mapowanie `action.primary`. W toolbarze: `light`, `dark`, `light · wariant A`.
   - usuń tymczasowe wartości z `theme.ts` z etapu 1. Button ma działać bez zmian w jego kodzie.
6. **Strony Storybooka** (MDX + małe komponenty pomocnicze w `.storybook/` lub `src/docs/`, nie w `src/components/`):
   - **Foundations / Colors:** palety global (próbki z nazwą tokenu, hex) i semantic (light/dark obok siebie, z wynikiem kontrastu).
   - **Foundations / Typography:** skala z przykładowym tekstem PL, rozmiar, waga, line-height, nazwa wariantu MUI.
   - **Foundations / Spacing, Radius, Elevation:** wizualne próbki z nazwami tokenów.
   - **Foundations / Tokens:** jak czytać 3 warstwy, nazewnictwo kod ↔ Figma, jak dodać token.
   - **Foundations / MUI:** tabela mapowania token → klucz motywu MUI (np. `color.action.primary.default` → `palette.primary.main`) i przykład użycia w kodzie (`sx`, `theme.palette`, `theme.spacing`).
   - Icons zostaw na później (nie w tym etapie).
   - Tabele w MDX nie renderują się bez `remark-gfm`: albo dodaj `remark-gfm` do `@storybook/addon-docs` (sprawdź w dokumentacji Storybooka 11), albo rób tabele w JSX.
   - Każda próbka koloru czyta wartość z tokenów, nie jest wpisana ręcznie.
7. **CHANGELOG.md:** wpis `0.2.0` (tokeny, motyw light/dark, wariant A, strony Foundations).
8. **Weryfikacja:** `npm run lint`, `npm run typecheck`, `npm run build-storybook` bez błędów; skrypt kontrastu bez błędów; w przeglądarce: strony Foundations się wyświetlają, przełącznik light/dark/wariant A zmienia Button i próbki, addon a11y bez naruszeń na Button i stronach Foundations.
9. **Git:** commity w Conventional Commits. **Zanim zrobisz push i otworzysz PR, zapytaj mnie o zgodę.** Po zgodzie: push gałęzi, PR do `main`, sprawdź podgląd Vercela dla PR i podaj mi link. Merge tylko po mojej akceptacji.

## Gotowe, gdy
- tokeny 3 warstw istnieją, motyw nie ma surowych wartości, light/dark i wariant A działają,
- strony Foundations (Colors, Typography, Spacing, Radius, Elevation, Tokens, MUI) są w Storybooku,
- kluczowe pary kolorów przechodzą WCAG AA (tabela ze skryptu),
- lint, typecheck i build przechodzą, PR ma działający podgląd na Vercelu,
- na koniec **krótkie podsumowanie**: link do PR i podglądu, co zrobione, czego nie i dlaczego, decyzje do podjęcia przeze mnie (np. wartości kolorów zmienione dla kontrastu).

## Uwagi z etapu 1
- TypeScript 6 (nie 7): Storybook nie czyta typów z TS 7.
- MUI v9 usunął system props na `Stack` itp. (`alignItems` → `sx`).
- Lint to `oxlint` (`npm run lint`).
- W Git Bash na Windowsie ścieżki API zaczynające się od `/` są zamieniane na ścieżki Windows: przy `vercel api` użyj `MSYS_NO_PATHCONV=1`.
- Nie używaj `vercel curl` (dodaje sekret omijania ochrony do projektu).
- Proste, powtarzalne kroki (np. strony z próbkami) możesz zlecać tańszym modelom, zgodnie z CLAUDE.md.
