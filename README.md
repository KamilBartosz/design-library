# Design Library

Biblioteka komponentów React (MUI v9 ostylowane własnymi tokenami) z dokumentacją w Storybooku.
Dla projektantów UX/UI i programistów budujących systemy wewnętrzne (ERP, TMS, B2B e-commerce).

**Storybook:** https://design-library-kappa.vercel.app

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

## Stack

React, TypeScript (strict), Vite, MUI v9 (Community), Storybook 11. Zasady: [DESIGN.md](DESIGN.md), historia zmian: [CHANGELOG.md](CHANGELOG.md).
