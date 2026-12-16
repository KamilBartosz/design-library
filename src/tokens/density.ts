/**
 * Density modes, values in px. Components do not know about density:
 * the theme reads the active mode and sets the heights.
 */
export const density = {
  compact: {
    'field-height': 32,
    'control-height-sm': 28,
    'control-height-lg': 40,
    'chip-height': 24,
    'table-row-height': 36,
  },
  comfortable: {
    'field-height': 40,
    'control-height-sm': 32,
    'control-height-lg': 48,
    'chip-height': 28,
    'table-row-height': 52,
  },
} as const;

export type Density = keyof typeof density;
export type DensityTokens = Record<keyof (typeof density)['compact'], number>;
