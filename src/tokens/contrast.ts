import type { SemanticColors } from './semantic.ts';
import { flattenTree } from './resolve.ts';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG contrast ratio of two `#RRGGBB` colors (1–21). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** WCAG 2.2 AA thresholds: text 4.5:1, UI elements and focus 3:1. */
const TEXT = 4.5;
const UI = 3;

type Pair = [foreground: string, background: string, min: number];

const surfaces = ['bg.canvas', 'bg.surface', 'bg.surface-raised', 'bg.subtle'];
const feedback = ['success', 'warning', 'error', 'info'].map((name) => `feedback.${name}`);
const status = ['draft', 'pending', 'approved', 'rejected', 'archived'].map((name) => `status.${name}`);

const pairs: Pair[] = [
  ...surfaces.flatMap((bg): Pair[] => [
    ['text.primary', bg, TEXT],
    ['text.secondary', bg, TEXT],
    ['text.link', bg, TEXT],
    ['border.strong', bg, UI],
    ['border.focus', bg, UI],
    ['accent.strong', bg, UI],
  ]),
  ['text.inverse', 'bg.inverse', TEXT],
  ...['action.primary', 'action.secondary', 'action.neutral', 'accent'].flatMap((role) =>
    ['default', 'hover', 'pressed'].map((state): Pair => [`${role}.on`, `${role}.${state}`, TEXT]),
  ),
  ['action.primary.default', 'bg.surface', UI],
  ['text.inverse', 'text.secondary', TEXT],
  // Remove icon in a chip.
  ['text.secondary', 'action.neutral.default', UI],
  ['accent.text', 'bg.surface', TEXT],
  ['accent.text', 'accent.subtle', TEXT],
  ...feedback.flatMap((role): Pair[] => [
    [`${role}.text`, `${role}.bg`, TEXT],
    [`${role}.icon`, `${role}.bg`, UI],
    // The theme maps `icon` to `palette.*.main`: helper text and filled buttons.
    [`${role}.icon`, 'bg.surface', TEXT],
    ['text.inverse', `${role}.icon`, TEXT],
    // Hover of filled buttons (`palette.*.dark`).
    ['text.inverse', `${role}.text`, TEXT],
  ]),
  ...status.map((role): Pair => [`${role}.text`, `${role}.bg`, TEXT]),
];

export interface ContrastResult {
  foreground: string;
  background: string;
  min: number;
  ratio: number;
  pass: boolean;
}

export function checkContrast(colors: SemanticColors): ContrastResult[] {
  const values = new Map(flattenTree(colors));
  const get = (path: string) => {
    const value = values.get(path);
    if (!value) throw new Error(`Unknown token: color.${path}`);
    return value;
  };
  return pairs.map(([foreground, background, min]) => {
    const ratio = contrastRatio(get(foreground), get(background));
    return { foreground, background, min, ratio, pass: ratio >= min };
  });
}
