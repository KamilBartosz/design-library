import { createTheme, type PaletteMode, type Theme } from '@mui/material/styles';

/**
 * TEMPORARY starter theme (stage 1).
 * Raw values live here only until design tokens arrive (stage 2, src/tokens/).
 */
const brand = {
  nearBlack: '#1D1D1F',
  nearWhite: '#F5F5F7',
  accent: '#F47521',
} as const;

export function createAppTheme(mode: PaletteMode): Theme {
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      // Main actions: near-black in light mode, inverted in dark mode (DESIGN.md, variant B).
      primary: isLight
        ? { main: brand.nearBlack, contrastText: brand.nearWhite }
        : { main: brand.nearWhite, contrastText: brand.nearBlack },
      // Brand accent. Dark text on orange: white on #F47521 fails WCAG AA (~3:1).
      secondary: { main: brand.accent, contrastText: brand.nearBlack },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  });
}

export const lightTheme = createAppTheme('light');
export const darkTheme = createAppTheme('dark');
