/**
 * Layer 1: global (primitive) tokens. Raw values without meaning.
 * Never use them in components: go through the semantic layer.
 */
export const color = {
  orange: {
    50: '#FFF4EC',
    100: '#FFE4D1',
    200: '#FFC7A1',
    300: '#FDA56C',
    400: '#F98C43',
    500: '#F47521',
    600: '#D8620F',
    700: '#AD4E0E',
    800: '#8F3F0C',
    900: '#66300E',
  },
  // 0 and 950 extend the 50–900 scale: pure white and the dark mode canvas.
  neutral: {
    0: '#FFFFFF',
    50: '#F7F8FA',
    100: '#EEF0F3',
    200: '#DFE2E7',
    300: '#C5CAD3',
    400: '#9AA1AE',
    500: '#737B8A',
    600: '#565D6B',
    700: '#3F434C',
    800: '#2B2D33',
    900: '#1D1D1F',
    950: '#131316',
  },
  green: {
    50: '#ECFAF1',
    100: '#D0F2DD',
    200: '#A3E4BC',
    300: '#6CCF94',
    400: '#3BB46E',
    500: '#1E9A54',
    600: '#167D43',
    700: '#126337',
    800: '#104F2E',
    900: '#0D3D25',
  },
  // Leans to yellow, so it does not blend with the brand orange.
  amber: {
    50: '#FFF9E6',
    100: '#FFEFBF',
    200: '#FFE08A',
    300: '#FBCB4B',
    400: '#EDB21A',
    500: '#CC9200',
    600: '#A17200',
    700: '#7D5800',
    800: '#634607',
    900: '#4A350A',
  },
  // Leans to crimson, so errors stay distinguishable from the brand orange.
  red: {
    50: '#FFF0F2',
    100: '#FFDCE1',
    200: '#FFB8C2',
    300: '#FF8A9B',
    400: '#F65A72',
    500: '#E0314F',
    600: '#C21F3D',
    700: '#9E1832',
    800: '#7D152A',
    900: '#5C1121',
  },
  blue: {
    50: '#EEF5FF',
    100: '#D9E8FF',
    200: '#B3D1FF',
    300: '#80B3FF',
    400: '#4C90F5',
    500: '#2670E0',
    600: '#1B59BD',
    700: '#184896',
    800: '#163A75',
    900: '#122C57',
  },
} as const;

/** Values in px. The name is the multiple of the 4px base: `space.8` = 32px = `theme.spacing(8)`. */
export const space = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

/** Values in px. */
export const radius = { none: 0, sm: 4, md: 8, lg: 12, full: 999 } as const;

/** Values in px. */
export const borderWidth = { default: 1, focus: 2 } as const;

export const elevation = {
  0: 'none',
  1: '0 1px 2px rgba(29, 29, 31, 0.12)',
  2: '0 2px 6px rgba(29, 29, 31, 0.14)',
  3: '0 6px 16px rgba(29, 29, 31, 0.16)',
  4: '0 16px 40px rgba(29, 29, 31, 0.22)',
} as const;

/** Durations in ms. */
export const motion = {
  duration: { fast: 100, normal: 200, slow: 300 },
  easing: { standard: 'cubic-bezier(0.4, 0, 0.2, 1)' },
} as const;

export const fontFamily = {
  sans: '"Roboto", "Helvetica", "Arial", sans-serif',
  mono: '"Roboto Mono", "Consolas", monospace',
} as const;

export interface TypographyToken {
  family: keyof typeof fontFamily;
  /** px, converted to rem in the theme */
  size: number;
  /** px */
  lineHeight: number;
  weight: 400 | 500 | 700;
}

export const typography = {
  display: { family: 'sans', size: 36, lineHeight: 44, weight: 700 },
  h1: { family: 'sans', size: 28, lineHeight: 36, weight: 700 },
  h2: { family: 'sans', size: 24, lineHeight: 32, weight: 700 },
  h3: { family: 'sans', size: 20, lineHeight: 28, weight: 500 },
  h4: { family: 'sans', size: 16, lineHeight: 24, weight: 500 },
  subtitle: { family: 'sans', size: 14, lineHeight: 20, weight: 500 },
  'body-md': { family: 'sans', size: 14, lineHeight: 20, weight: 400 },
  'body-sm': { family: 'sans', size: 12, lineHeight: 16, weight: 400 },
  label: { family: 'sans', size: 12, lineHeight: 16, weight: 500 },
  caption: { family: 'sans', size: 11, lineHeight: 16, weight: 400 },
  code: { family: 'mono', size: 13, lineHeight: 20, weight: 400 },
} as const satisfies Record<string, TypographyToken>;
