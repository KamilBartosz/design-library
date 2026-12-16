# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersjonowanie: [SemVer](https://semver.org/lang/pl/).

## [Unreleased]

## [0.5.1] - 2026-12-16

### Naprawione
- **Chip:** ikona ma kolor z tokenu `text.secondary` zamiast domyślnej szarości MUI.
- **TextField, Select:** przerwa w ramce ma równy odstęp 4 px po obu stronach etykiety.

## [0.5.0] - 2026-12-16

### Dodane
- **Biblioteka w Figmie:** zmienne (Light/Dark, Compact/Comfortable), style tekstu i cieni, 8 komponentów, wzorce ERP i makieta „Lista zamówień”.
- Link do Figmy na stronie Docs każdego komponentu i wzorca oraz podgląd w panelu **Design** (`@storybook/addon-designs`).
- Zasada aktualizacji Figmy w `DESIGN.md`.

### Zmienione
- **Storybook:** logo Design Library w panelu bocznym (wersja jasna lub ciemna zależnie od motywu systemu) i własny favicon.

## [0.4.0] - 2026-12-16

### Dodane
- Wzorce ERP: **DataTable** (tabela na MUI Data Grid Community: sortowanie, strony, zaznaczanie, stany ładowania, braku danych, braku wyników i błędu), **FilterBar** (wyszukiwarka, filtry, usuwalne chipy) i **PageHeader** (okruszki, tytuł, status, akcje).
- Widok pokazowy **ERP Patterns / Order list**: wszystkie trzy wzorce razem, z działającym filtrowaniem i akcją zbiorczą.
- Style i domyślne ustawienia Data Grid w motywie. Wysokość wiersza z gęstości: 36 px compact, 52 px comfortable.
- Teksty Data Grid po polsku i angielsku, z uzupełnieniem brakujących w tłumaczeniu MUI.

## [0.3.0] - 2026-12-16

### Dodane
- Komponenty **TextField**, **Select**, **Checkbox**, **Switch**, **Chip** (ze statusami dokumentów), **Alert** i **Dialog**, każdy z dokumentacją i stories dla stanów.
- **Gęstość** compact / comfortable: `createAppTheme(tokeny, { density })` i przełącznik w toolbarze, niezależny od motywu.
- **Język** pl-PL / en-US: `createAppTheme(tokeny, { locale })`, słownik tekstów biblioteki i przełącznik w toolbarze.
- Funkcje `formatDate`, `formatTime`, `formatNumber` i `formatCurrency` oraz strona **Foundations / Language**.
- Strona **Changelog** i znaczniki `new` / `updated` w menu.
- Tokeny gęstości: `control-height-sm`, `control-height-lg`, `chip-height`.

### Zmienione
- **Button:** wysokość zależy od gęstości i jest równa wysokości pól, kolor `error` dla akcji niszczących, obsługa `ref` w React 18, pełna dokumentacja.
- **Kolory MUI:** `secondary` jest teraz neutralny, a kolor marki ma osobną nazwę `accent` (`color="accent"`, `palette.accent`), żeby nie konkurował z akcją główną.
- Obramowanie pól używa `border.strong` (3:1), a focus `border.focus`.
- Focus kontrolek to tylko obrys, bez pulsującego tła MUI.

## [0.2.0] - 2026-12-16

### Dodane
- Tokeny w trzech warstwach (`src/tokens/`): global, semantic (light/dark), component, oraz tokeny gęstości compact/comfortable.
- Motyw MUI light i dark zbudowany z tokenów, z globalnym focusem 2 px i obsługą `prefers-reduced-motion`.
- **Wariant A** (pomarańczowe akcje główne) jako motyw do porównania w toolbarze.
- Strony **Foundations**: Colors, Typography, Spacing, Radius, Elevation, Tokens, MUI.
- `npm run check-contrast`: sprawdza kontrast kluczowych par kolorów według WCAG 2.2 AA.

### Zmienione
- `color.orange.700`: `#B85410` → `#AD4E0E`, bo tekst na szarym tle nie miał 4.5:1.
- Baza odstępów motywu: 4 px zamiast domyślnych 8 px MUI (`theme.spacing(2)` = 8 px).
- Tekst przycisków bez wersalików.

### Naprawione
- Kolejność sekcji w menu Storybooka (Storybook 11 czyta ją z `main.ts`).
- Tło przykładów na stronach Docs zgodne z wybranym motywem.

### Usunięte
- Tymczasowe wartości kolorów z `src/theme/theme.ts`.

## [0.1.0] - 2026-12-15

### Dodane
- Szkielet projektu: React 19 + TypeScript (strict) + Vite, alias `@/` → `src/`, oxlint.
- MUI v9 (`@mui/material`, `@mui/icons-material`, Emotion), font Roboto i Roboto Mono.
- Tymczasowy motyw startowy (light/dark): primary `#1D1D1F`, akcent `#F47521` jako `secondary`.
- Storybook 11 (`@storybook/react-vite`): addony docs, a11y, themes; viewport; przełącznik motywu w toolbarze.
- Strona **Introduction** i przykładowy komponent **Button** (warianty, rozmiary, disabled, loading).
- Konfiguracja deployu na Vercel (`vercel.json`): produkcja z `main`, podgląd dla każdego PR. Storybook: https://design-library-kappa.vercel.app
