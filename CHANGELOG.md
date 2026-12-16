# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersjonowanie: [SemVer](https://semver.org/lang/pl/).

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
