# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersjonowanie: [SemVer](https://semver.org/lang/pl/).

## [0.1.0] - 2026-12-15

### Dodane
- Szkielet projektu: React 19 + TypeScript (strict) + Vite, alias `@/` → `src/`, oxlint.
- MUI v9 (`@mui/material`, `@mui/icons-material`, Emotion), font Roboto i Roboto Mono.
- Tymczasowy motyw startowy (light/dark): primary `#1D1D1F`, akcent `#F47521` jako `secondary`.
- Storybook 11 (`@storybook/react-vite`): addony docs, a11y, themes; viewport; przełącznik motywu w toolbarze.
- Strona **Introduction** i przykładowy komponent **Button** (warianty, rozmiary, disabled, loading).
- Konfiguracja deployu na Vercel (`vercel.json`): produkcja z `main`, podgląd dla każdego PR. Storybook: https://design-library-kappa.vercel.app
