import type { CSSProperties } from 'react';
import type {} from '@mui/x-data-grid/themeAugmentation';
import type { Locale } from '../i18n/messages';
import type { Density, DensityTokens, SemanticTokens } from '../tokens';

/** Tokens without a matching MUI theme key (e.g. `theme.tokens.color.status.draft.bg`). */
export interface ThemeTokens {
  color: SemanticTokens['color'];
  density: Record<Density, DensityTokens>;
  /** Density this theme was built with: `theme.tokens.density[theme.tokens.activeDensity]`. */
  activeDensity: Density;
  radius: { none: number; sm: number; md: number; lg: number; full: number };
}

interface CustomVariants<T> {
  display: T;
  bodySm: T;
  label: T;
  code: T;
}

declare module '@mui/material/styles' {
  interface Theme {
    /** Language of the texts built into the library and MUI. */
    locale?: Locale;
    tokens: ThemeTokens;
  }
  interface ThemeOptions {
    locale?: Locale;
    tokens?: ThemeTokens;
  }
  /** Brand color. Separate from `secondary`, which is neutral. */
  interface Palette {
    accent: Palette['primary'];
  }
  interface PaletteOptions {
    accent?: PaletteOptions['primary'];
  }
  interface TypographyVariants extends CustomVariants<CSSProperties> {}
  interface TypographyVariantsOptions extends Partial<CustomVariants<CSSProperties>> {}
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides extends CustomVariants<true> {}
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    accent: true;
  }
}
