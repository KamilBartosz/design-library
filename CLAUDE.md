# Design Library: instrukcje dla Claude

## Projekt
**Design Library** to biblioteka komponentów (MUI ostylowane własnymi tokenami) z dokumentacją w Storybooku. Służy współpracy projektanta UX/UI z programistami przy budowie systemów wewnętrznych (ERP, TMS, B2B e-commerce, strony partnerskie).

- To **wersja kursowa** (projekt zaliczeniowy kursu pracy z AI). Repo jest **publiczne**, deploy na **Vercel**.
- **Termin: 2026-12-16, 23:59.** Zakres MVP, priorytety podane niżej.
- Po kursie projekt zostanie skopiowany (bez historii) do repo firmowego i tam rozwijany.

### Twarde zasady kursowe
- **Zero danych firmy:** żadnej nazwy firmy, logo, nazw systemów wewnętrznych, danych osobowych zespołu czy klientów. Marka neutralna: „Design Library”. Wyjątek świadomie zaakceptowany przez użytkownika: kolor primary `#F47521` (sam kolor bez nazwy firmy).
- Zero sekretów w repo (klucze, hasła, `.env`).
- **Prompty i notatki piszemy jak publiczne:** `docs/prompts/` jest w repo. Nazwy firmy, systemów, klientów i inne wrażliwe treści tylko w `docs/private/`.
- Prowadzący musi móc wejść w repo i aplikację bez logowania i bez czekania na zgodę.

## Stack
- React + TypeScript (strict) + Vite. Zespół używa React 18 i przechodzi na 19.3. Nie używaj API dostępnych tylko w React 19, chyba że nie da się inaczej.
- **MUI v9**: `@mui/material`, Emotion, `@mui/x-data-grid` i `@mui/x-date-pickers` **tylko w wersjach Community (MIT)**. Żadnych paczek Pro/Premium.
- Storybook (framework `@storybook/react-vite`), wystawiony na Vercelu jako strona statyczna (`storybook-static`).
- Stack docelowy zespołu: React Router, Redux Toolkit + Saga. Biblioteka **nie zależy** od nich (patrz zasady kodu).
- MCP: `mui-mcp` w `.mcp.json`. **API MUI sprawdzaj przez MUI MCP, nie z pamięci** (v9 jest nowe). Później `@storybook/addon-mcp`.

## Struktura (docelowa)
```
src/
  tokens/        # tokeny bazowe (JSON): global → semantic → component
  theme/         # budowa motywu MUI z tokenów: light/dark, gęstość, locale
  components/<Name>/   # Name.tsx, Name.stories.tsx, Name.mdx, index.ts
  patterns/<Name>/     # wzorce ERP złożone z komponentów
  i18n/          # teksty PL/EN, formaty dat/liczb
.storybook/      # konfiguracja, motyw UI Storybooka, dekoratory, toolbary
docs/
  prompts/       # prompty etapów (PUBLICZNE: trafiają do repo)
  private/       # notatki prywatne (→ .gitignore, nie trafiają do repo)
CHANGELOG.md
DESIGN.md        # zasady design systemu: czytaj przed pracą nad UI
```

## Struktura menu Storybooka
1. **Introduction:** czym jest biblioteka, jak z niej korzystać (projektant / programista).
2. **Foundations:** Colors, Typography, Spacing, Radius, Elevation, Icons (kopiowanie SVG/kodu), Tokens.
3. **Foundations / MUI:** mapowanie tokenów na motyw MUI.
4. **Components:** komponenty bazowe.
5. **ERP Patterns:** wzorce złożone (tabela z filtrami, nagłówek widoku…).
6. **Mobile:** zapowiedź: osobna biblioteka (React Native Paper / Material 3) na tych samych tokenach, po kursie.
7. **Changelog**.

Toolbar globalny: motyw (light/dark), gęstość (compact/comfortable), język i locale (pl-PL / en-US), viewport.

## Zasady kodu
- **Żadnych zahardkodowanych kolorów, rozmiarów ani odstępów:** tylko tokeny lub `theme`.
- Komponenty **opakowują MUI** (motyw, warianty, domyślne propsy), a nie budują od zera tego, co MUI już ma.
- Komponenty są **prezentacyjne**: dane i zdarzenia przez propsy, bez Reduxa i bez routera. Linki przyjmują komponent linku z zewnątrz (`component` prop).
- Nazwy, API i kod **po angielsku**. Domyślne ustawienia **pod rynek polski** (pl-PL). Formaty zależne od kraju (daty, liczby, waluty) są wybierane przez prop lub locale.
- Dostępność: **WCAG 2.2 AA** (kontrast, focus-visible, etykiety, klawiatura).
- Komponent jest zrobiony (Definition of Done), gdy:
  1. używa tylko tokenów i motywu,
  2. ma stories dla **wszystkich stanów** (default, hover, focus, disabled, error, loading, read-only, jeśli dotyczy) i rozmiarów,
  3. ma dokumentację MDX według szablonu z DESIGN.md (kiedy używać / nie używać, propsy, przykłady kodu),
  4. przechodzi addon a11y bez błędów,
  5. działa w light/dark, w obu gęstościach i na mobile (responsywność),
  6. ma link do Figmy (gdy istnieje odpowiednik) i wpis w CHANGELOG.md oraz tag `new`/`updated` w story.

## Git i deploy
- Gałęzie `feat/…`, `fix/…`, `docs/…`; Conventional Commits; zmiany przez PR (Vercel robi podgląd dla każdego PR).
- `.gitignore` zawiera m.in.: `node_modules`, `storybook-static`, `.env*`, `*.lnk`, `docs/private/`.
- Przed commitem: lint, typecheck i build Storybooka muszą przejść.

## Współpraca z użytkownikiem
- Użytkownik jest **UX/UI designerem (poziom mid)**, nie programistą. Pojęcia techniczne tłumacz prosto, krótko.
- Odpowiadaj **po polsku, zwięźle**, bez pochwał. Oceniaj profesjonalnie, z argumentami za i przeciw.
- Pytaj przed działaniami nieodwracalnymi i publicznymi (push, publikacja, usuwanie, zmiana widoczności repo).
- **Dobór modelu:** proste, mechaniczne zadania (wyszukiwanie, powtarzalne pliki, sprawdzanie) zlecaj tańszym modelom (subagenci Sonnet/Haiku), a Opus zostaw do architektury i projektowania. Nigdy kosztem jakości.
- Po każdym etapie: krótkie podsumowanie, co zrobione, co nie, link do deploymentu.

## Priorytety MVP (do 16.12)
1. Szkielet + Storybook + publiczne repo + działający deploy na Vercelu.
2. Tokeny → motyw MUI (light/dark), strony Foundations + MUI.
3. Ok. 8 komponentów: Button, TextField, Select, Checkbox, Switch, Chip, Alert, Dialog. Przełączniki języka i gęstości, badge `updated`, changelog.
4. 1–2 wzorce ERP: tabela z filtrami (Data Grid Community), nagłówek widoku.
5. Opcjonalnie: zmienne i linki do Figmy, paleta poleceń Ctrl+K.

**Poza MVP:** logowanie (Supabase), funkcja AI, pełna dwujęzyczność dokumentacji, komponenty mobilne, paczka npm, CODEOWNERS.
