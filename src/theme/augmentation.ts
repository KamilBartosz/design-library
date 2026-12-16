import type { CSSProperties } from 'react';
import type { Density, SemanticTokens } from '../tokens';

/** Tokens without a matching MUI theme key (e.g. `theme.tokens.color.status.draft.bg`). */
export interface ThemeTokens {
  color: SemanticTokens['color'];
  density: Record<Density, { 'field-height': number; 'table-row-height': number }>;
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
    tokens: ThemeTokens;
  }
  interface ThemeOptions {
    tokens?: ThemeTokens;
  }
  interface TypographyVariants extends CustomVariants<CSSProperties> {}
  interface TypographyVariantsOptions extends Partial<CustomVariants<CSSProperties>> {}
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides extends CustomVariants<true> {}
}
