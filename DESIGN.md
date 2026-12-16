# Design Library: zasady design systemu

Źródło prawdy: **kod (tokeny w `src/tokens/`)**. Figma jest ich odbiciem (zmienne i komponenty o tych samych nazwach).
Kolor główny i font ustalone przez projektanta (2026-12-15). Pozostałe wartości to propozycje startowe do zmiany.

## 1. Zasady projektowe (systemy ERP i wewnętrzne)
1. **Efektywność ponad ozdobność:** użytkownicy pracują godzinami, liczy się szybkość i czytelność.
2. **Gęstość z wyboru:** compact dla danych, comfortable dla formularzy i rzadkich zadań.
3. **Przewidywalność:** ten sam problem zawsze ma to samo rozwiązanie.
4. **Stan zawsze widoczny:** ładowanie, błąd, pusty stan, tylko do odczytu.
5. **Dostępność WCAG 2.2 AA** jako minimum, a nie dodatek.

## 2. Tokeny: 3 warstwy
| Warstwa | Przykład | Zasada |
|---|---|---|
| **Global (primitive)** | `color.blue.600`, `space.4` | surowe wartości, bez znaczenia; **nie używać w komponentach** |
| **Semantic (alias)** | `color.action.primary.default` → `color.blue.600` | rola; **tu działa light/dark** |
| **Component** | `button.primary.bg` → `color.action.primary.default` | tylko gdy komponent potrzebuje wyjątku |

Komponenty korzystają z warstwy **semantic** (lub component), nigdy z global.

### Nazewnictwo
- Kod (JSON/TS): `color.text.primary`, czyli kropki i małe litery.
- Figma (zmienne): `color/text/primary`, czyli te same nazwy z `/`.
- Kolekcje w Figmie: **Primitives** · **Semantic** (tryby: Light, Dark) · **Component** · **Density** (tryby: Compact, Comfortable).

### Kolory semantyczne (minimum)
- `color.bg.*`: canvas, surface, surface-raised, subtle, inverse
- `color.text.*`: primary, secondary, disabled, inverse, link
- `color.border.*`: default, strong, focus
- `color.action.primary|secondary|neutral.*`: default, hover, pressed, disabled, on (tekst na tle)
- `color.accent.*`: default, hover, pressed, strong (cienkie wskaźniki), subtle (tło), text, on
- `color.feedback.success|warning|error|info.*`: bg, border, text, icon
- `color.status.*`: kolory statusów dokumentów ERP (np. draft, pending, approved, rejected, archived)

### Paleta startowa
- **Primary: pomarańczowy, bazowo `#F47521`** (`color.orange.500`). Skala 50–900 wygenerowana wokół tej wartości.
- **Decyzja (wariant B, 2026-12-15): akcje główne są czarne, pomarańcz to akcent marki.**
  - `color.action.primary.default` = prawie czarny (`color.neutral.900` ≈ `#1D1D1F`, ok. 17:1 z białym). W trybie dark odwrotnie: jasne tło, ciemny tekst.
  - `color.accent.*` = `#F47521`: wypełnienia i badge z ciemnym tekstem. Cienkie wskaźniki (podkreślenie zakładki, przełączniki) i focus w trybie light używają ciemniejszego `color.orange.600` (`accent.strong`, `border.focus`), bo `#F47521` na białym nie ma 3:1.
  - Tekst lub link w kolorze marki na białym = `color.orange.700` = `#AD4E0E` (ok. 5.4:1). Sam `#F47521` z białym tekstem ma tylko ok. 2.8:1, więc **nie spełnia AA**.
  - W MUI: `primary` = akcja główna, `secondary` = neutralny, `accent` = kolor marki. Pomarańcz nigdy nie jest „secondary”, bo przyciąga wzrok mocniej niż czarny.
  - **Alternatywa A** (pomarańczowe przyciski `orange.700`) do porównania w Storybooku jako drugi motyw. Zmiana dotyczy tylko mapowania `action.primary`.
- Neutral: chłodne szarości (50–900, plus `0` = biały i `950` = tło trybu dark); feedback: zielony, bursztynowy, czerwony, niebieski. Error musi być wyraźnie odróżnialny od primary (pomarańcz i czerwień są blisko).
- Każda para tekst/tło: kontrast ≥ 4.5:1 (tekst), ≥ 3:1 (elementy UI, focus).

### Typografia
- Font: **Roboto** (rodzina; domyślny font MUI, darmowy, ma cyfry tabelaryczne `tabular-nums`). Kod: **Roboto Mono**.
- Skala: `display`, `h1`–`h4`, `subtitle`, `body-md` (14px, domyślny w ERP), `body-sm` (12px), `label`, `caption`, `code`.
- Liczby w tabelach: wyrównanie do prawej, `tabular-nums`.

### Pozostałe
- **Spacing:** baza 4px → `space.0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16` = 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. Numer to mnożnik bazy, taki sam jak w `theme.spacing(n)`.
- **Radius:** `none 0`, `sm 4`, `md 8`, `lg 12`, `full 999`.
- **Elevation:** 0–4 (cienie), w trybie dark jaśniejsze tło zamiast cienia.
- **Motion:** `fast 100ms`, `normal 200ms`, `slow 300ms`; respektuj `prefers-reduced-motion`.
- **Breakpoints:** domyślne MUI (xs 0, sm 600, md 900, lg 1200, xl 1536).
- **Gęstość:** compact (pole 32px, wiersz tabeli 36px) / comfortable (pole 40px, wiersz 52px). Przyciski `medium` mają wysokość pola. Gęstość ustawia motyw, komponenty jej nie znają.

## 3. Stany komponentów
Każdy interaktywny komponent obsługuje (jeśli dotyczy): **default, hover, focus-visible, active/pressed, selected, disabled, read-only, loading, error, empty**.
- `disabled` = niedostępne teraz; `read-only` = widać wartość, nie można edytować (częste w ERP, musi być czytelne).
- Focus zawsze widoczny (`color.border.focus`, 2px).

## 4. Język i formaty
- API i nazwy komponentów: **angielski**. Domyślne treści i formaty: **pl-PL**.
- Przełącznik w Storybooku: **pl-PL / en-US**.

| | pl-PL | en-US |
|---|---|---|
| Data | 16.12.2026 | 12/16/2026 |
| Liczba | 1 234,56 | 1,234.56 |
| Waluta | 1 234,56 zł | $1,234.56 |
| Czas | 23:59 | 11:59 PM |

Komponenty zależne od kraju przyjmują `locale` lub `format` jako prop, więc programista sam wybiera wariant.

## 5. Mikrocopy
- Przyciski: czasownik + obiekt („Zapisz zamówienie”, nie „OK”).
- Błędy: co się stało + co zrobić („Podaj NIP w formacie 10 cyfr”).
- Puste stany: dlaczego pusto + akcja.

## 6. Szablon dokumentacji komponentu (MDX)
1. **Opis:** jednym zdaniem, czym jest.
2. **Kiedy używać / kiedy nie** (z alternatywą).
3. **Anatomia:** z czego się składa.
4. **Warianty i rozmiary:** żywe przykłady.
5. **Stany.**
6. **Zasady treści** (mikrocopy).
7. **Dostępność:** klawiatura, etykiety, ARIA.
8. **Propsy:** tabela (auto z TypeScript).
9. **Kod:** przykłady do skopiowania.
10. **Figma:** link do komponentu. **Changelog:** ostatnie zmiany.

## 7. Cykl życia komponentu
- **Kryterium wejścia:** komponent lub wzorzec używany w ≥ 2 miejscach / produktach.
- **Wersjonowanie:** SemVer; każda zmiana trafia do `CHANGELOG.md`.
- **Badge:** tag `new` lub `updated` w story przez **30 dni** od zmiany, z linkiem do changelogu.
- **Zmiany:** przez PR; zmiany wizualne i UX akceptuje projektant, zmiany w kodzie opiekun po stronie dev.

### Aktualizacja Figmy
Źródłem prawdy jest kod. Biblioteka: [Design Library w Figmie](https://www.figma.com/design/re4crpJNAbCEwv04iKNXsM/Design-Library).
1. **Najpierw kod:** zmiana w `src/`, PR, akceptacja i wpis w `CHANGELOG.md`.
2. **Potem Figma:** projektant wprowadza tę samą zmianę w bibliotece, przed wydaniem wersji, i zmienia numer wersji na stronie Cover.
3. **Pomysł z Figmy** to propozycja, dopóki nie trafi do kodu. Rób go na osobnej stronie lub w kopii pliku.

Jak sprawdzić zgodność:
- **Zmienne:** porównaj nazwy i wartości w obu trybach z `src/tokens/` (Claude z podłączoną Figmą zrobi to skryptem).
- **Wygląd:** zestaw ramkę „Preview” komponentu ze stories w Light/Comfortable i Dark/Compact.
- **Linki:** nowy komponent dopisz w `src/docs/figma.ts`. Nie usuwaj i nie odtwarzaj komponentu w Figmie, bo zmieni się jego `node-id` i link przestanie działać.

Tylko w Figmie istnieją: zmienne `elevation/*`, `state/*` i `density/checkbox-padding`, styl tekstu `link` oraz właściwości `filled`, `active` i `mobile`. W kodzie te wartości wynikają z MUI, treści pola lub szerokości ekranu.

## 8. Mobile (po kursie)
Osobna biblioteka komponentów (React Native + React Native Paper / Material 3, terminale Zebra) na **tych samych tokenach global i semantic**. Specyfika: duże pola dotykowe, wysoki kontrast, wzorzec skanowania, obsługa fizycznych klawiszy.
