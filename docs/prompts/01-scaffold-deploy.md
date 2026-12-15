# Prompt #1: szkielet projektu, Storybook, GitHub, Vercel

> Uruchom w nowym wątku w folderze `C:\dev\ProductLabAI_FinalProjectDEV`.

## Kontekst
Przeczytaj najpierw `CLAUDE.md` i `DESIGN.md`. To etap 1 z priorytetów MVP. Termin całego projektu: **2026-12-16, 23:59**, więc idź prosto do celu, bez rozbudowy ponad ten etap.

## Cel etapu
Działająca, pusta biblioteka: React + Vite + TS + MUI v9 + Storybook, w **publicznym** repo na GitHubie, z automatycznym deployem Storybooka na Vercelu (produkcja z `main` i podgląd dla każdego PR).

## Zadania
1. **Sprawdź środowisko:** `node`, `npm`, `git`, `gh auth status`. Jeśli `gh` nie jest zalogowany, zatrzymaj się i poproś mnie o `gh auth login`. Haseł nie wpisujesz za mnie.
2. **Szkielet:** Vite (React + TypeScript) w bieżącym folderze. **Nie nadpisuj** `CLAUDE.md`, `DESIGN.md`, `docs/` ani skrótu `FinalProject Presentation.lnk`. TypeScript w trybie strict, ESLint, alias `@/` → `src/`.
3. **MUI v9:** zainstaluj `@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`, font Roboto (`@fontsource/roboto` + `@fontsource/roboto-mono`). Wersje i API sprawdź przez **MUI MCP**. Data Grid i Date Pickers jeszcze nie (przyjdą w kolejnych etapach).
4. **Motyw startowy (tymczasowy):** `src/theme/` z minimalnym `createTheme`: font Roboto, primary prawie czarny `#1D1D1F`, akcent `#F47521` jako `secondary`. Pełne tokeny powstaną w etapie 2, więc tu nic więcej.
5. **Storybook** (`@storybook/react-vite`, najnowsza stabilna). Addony: docs, a11y, themes, viewport. Dekorator globalny z `ThemeProvider` + `CssBaseline`. Toolbar: motyw light/dark (na razie może przełączać tylko `palette.mode`).
6. **Zawartość startowa:**
   - strona MDX **Introduction**: krótko, czym jest Design Library, dla kogo (projektant / programista), struktura menu (Foundations / Components / ERP Patterns / Mobile / Changelog) z dopiskiem „w budowie”,
   - jeden przykładowy komponent `src/components/Button/` (opakowanie MUI Button) ze story: warianty i stany (default, disabled, loading jeśli dostępne w v9). To dowód, że cały łańcuch działa.
7. **Pliki projektu:**
   - `.gitignore`: `node_modules`, `dist`, `storybook-static`, `.env*`, `*.lnk`, `docs/private/`, logi,
   - `.mcp.json` z serwerem `mui-mcp` (`npx -y @mui/mcp@latest`), scope project,
   - `README.md` (krótko: co to jest, link do Storybooka na Vercelu (uzupełnisz po deployu), jak uruchomić lokalnie),
   - `CHANGELOG.md` z wpisem `0.1.0`: szkielet projektu,
   - `vercel.json`: build `npm run build-storybook`, output `storybook-static`, framework `null` (strona statyczna).
8. **Weryfikacja lokalna:** `npm run lint`, typecheck, `npm run build-storybook` bez błędów; uruchom Storybooka i sprawdź w przeglądarce, że Introduction i Button się wyświetlają, a przełącznik motywu działa.
9. **GitHub:** `git init`, gałąź `main`, commit (Conventional Commits). **Zanim utworzysz publiczne repo i zrobisz push, zapytaj mnie o zgodę** i pokaż nazwę repo (propozycja: `design-library`). Po zgodzie: `gh repo create … --public --source . --push`.
10. **Vercel:** połączenie repo z Vercelem robię ja w przeglądarce. Daj mi krótką instrukcję krok po kroku (Import project → wybór repo → ustawienia z `vercel.json`). Gdy podam adres deploymentu, sprawdź, czy działa, i wpisz link do README (commit + push).

## Gotowe, gdy
- repo publiczne na GitHubie, deploy na Vercelu działa i pokazuje Storybooka,
- lint, typecheck i build przechodzą,
- na koniec dajesz mi **krótkie podsumowanie**: link do repo, link do Storybooka, co zrobione, czego nie zrobiono i dlaczego.

## Uwagi
- Proste, powtarzalne kroki możesz zlecać tańszym modelom (subagenci), zgodnie z CLAUDE.md.
- Jeśli coś w MUI v9 lub Storybooku działa inaczej, niż zakłada ten prompt, wybierz rozwiązanie zgodne z dokumentacją i napisz mi w podsumowaniu, co zmieniłeś.
