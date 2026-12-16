# Design Library

Biblioteka komponentów React (MUI v9 ostylowane własnymi tokenami) z dokumentacją w Storybooku.
Dla projektantów UX/UI i programistów budujących systemy wewnętrzne (ERP, TMS, B2B e-commerce).

**Storybook:** https://design-library-kappa.vercel.app

**Figma:** https://www.figma.com/design/re4crpJNAbCEwv04iKNXsM/Design-Library

Najszybszy podgląd całości: [widok „Lista zamówień”](https://design-library-kappa.vercel.app/?path=/story/erp-patterns-order-list--default).

## Co jest w środku

- **Foundations:** kolory, typografia, odstępy, zaokrąglenia, cienie, język i formaty, tokeny, mapowanie na motyw MUI.
- **Components:** Alert, Button, Checkbox, Chip, Dialog, Select, Switch, TextField.
- **ERP Patterns:** DataTable, FilterBar, PageHeader i widok „Lista zamówień”.
- **Figma:** zmienne, 8 komponentów, wzorce i makieta „Lista zamówień”, z linkami ze stron Docs.
- **Toolbar Storybooka:** motyw light/dark, gęstość compact/comfortable, język pl-PL/en-US.

Poza obecnym zakresem: strona z ikonami, komponenty mobilne (React Native), paczka npm.

## Uruchomienie lokalne

Wymagany Node.js 20.19+ (zalecany 22+).

```bash
npm install
npm run storybook        # Storybook na http://localhost:6006
```

## Skrypty

| Skrypt | Co robi |
|---|---|
| `npm run storybook` | Storybook w trybie deweloperskim |
| `npm run build-storybook` | statyczny build do `storybook-static/` (używa go Vercel) |
| `npm run lint` | lint (oxlint) |
| `npm run typecheck` | sprawdzenie typów TypeScript |
| `npm run check-contrast` | kontrast kluczowych par kolorów według WCAG 2.2 AA |

## Stack

React, TypeScript (strict), Vite, MUI v9 i Data Grid (Community, MIT), Storybook 11. Zasady: [DESIGN.md](DESIGN.md), historia zmian: [CHANGELOG.md](CHANGELOG.md).
