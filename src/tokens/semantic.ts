import { elevation } from './global.ts';
import { resolveTree, type ColorRef, type ColorRefTree, type MapLeaves } from './resolve.ts';

/**
 * Layer 2: semantic tokens. They give global values a role; light/dark happens here.
 * Full token name: `color.` + path, e.g. `color.text.primary` (Figma: `color/text/primary`).
 */
const light = {
  bg: {
    canvas: '{color.neutral.50}',
    surface: '{color.neutral.0}',
    'surface-raised': '{color.neutral.0}',
    subtle: '{color.neutral.100}',
    inverse: '{color.neutral.900}',
  },
  text: {
    primary: '{color.neutral.900}',
    secondary: '{color.neutral.600}',
    disabled: '{color.neutral.400}',
    inverse: '{color.neutral.0}',
    link: '{color.orange.700}',
  },
  border: {
    default: '{color.neutral.200}',
    strong: '{color.neutral.500}',
    focus: '{color.orange.600}',
  },
  action: {
    primary: {
      default: '{color.neutral.900}',
      hover: '{color.neutral.700}',
      pressed: '{color.neutral.600}',
      disabled: '{color.neutral.200}',
      on: '{color.neutral.0}',
    },
    secondary: {
      default: '{color.neutral.0}',
      hover: '{color.neutral.50}',
      pressed: '{color.neutral.100}',
      disabled: '{color.neutral.50}',
      on: '{color.neutral.900}',
    },
    neutral: {
      default: '{color.neutral.100}',
      hover: '{color.neutral.200}',
      pressed: '{color.neutral.300}',
      disabled: '{color.neutral.100}',
      on: '{color.neutral.900}',
    },
  },
  accent: {
    default: '{color.orange.500}',
    hover: '{color.orange.400}',
    pressed: '{color.orange.300}',
    // Thin indicators (active tab, switch): orange.500 on white is below 3:1.
    strong: '{color.orange.600}',
    subtle: '{color.orange.50}',
    text: '{color.orange.700}',
    on: '{color.neutral.900}',
  },
  feedback: {
    success: {
      bg: '{color.green.50}',
      border: '{color.green.300}',
      text: '{color.green.700}',
      icon: '{color.green.600}',
    },
    warning: {
      bg: '{color.amber.50}',
      border: '{color.amber.300}',
      text: '{color.amber.800}',
      icon: '{color.amber.700}',
    },
    error: {
      bg: '{color.red.50}',
      border: '{color.red.300}',
      text: '{color.red.700}',
      icon: '{color.red.600}',
    },
    info: {
      bg: '{color.blue.50}',
      border: '{color.blue.300}',
      text: '{color.blue.700}',
      icon: '{color.blue.600}',
    },
  },
  status: {
    draft: {
      bg: '{color.neutral.0}',
      border: '{color.neutral.400}',
      text: '{color.neutral.700}',
    },
    pending: {
      bg: '{color.amber.100}',
      border: '{color.amber.300}',
      text: '{color.amber.800}',
    },
    approved: {
      bg: '{color.green.100}',
      border: '{color.green.300}',
      text: '{color.green.800}',
    },
    rejected: {
      bg: '{color.red.100}',
      border: '{color.red.300}',
      text: '{color.red.800}',
    },
    archived: {
      bg: '{color.neutral.200}',
      border: '{color.neutral.300}',
      text: '{color.neutral.600}',
    },
  },
} as const satisfies ColorRefTree;

export type SemanticColorRefs = MapLeaves<typeof light, ColorRef>;
export type SemanticColors = MapLeaves<typeof light, string>;

const dark: SemanticColorRefs = {
  bg: {
    canvas: '{color.neutral.950}',
    surface: '{color.neutral.900}',
    'surface-raised': '{color.neutral.800}',
    subtle: '{color.neutral.800}',
    inverse: '{color.neutral.50}',
  },
  text: {
    primary: '{color.neutral.50}',
    secondary: '{color.neutral.300}',
    disabled: '{color.neutral.500}',
    inverse: '{color.neutral.900}',
    link: '{color.orange.300}',
  },
  border: {
    default: '{color.neutral.700}',
    strong: '{color.neutral.400}',
    focus: '{color.orange.400}',
  },
  action: {
    primary: {
      default: '{color.neutral.50}',
      hover: '{color.neutral.200}',
      pressed: '{color.neutral.300}',
      disabled: '{color.neutral.700}',
      on: '{color.neutral.900}',
    },
    secondary: {
      default: '{color.neutral.900}',
      hover: '{color.neutral.800}',
      pressed: '{color.neutral.700}',
      disabled: '{color.neutral.900}',
      on: '{color.neutral.50}',
    },
    neutral: {
      default: '{color.neutral.800}',
      hover: '{color.neutral.700}',
      pressed: '{color.neutral.600}',
      disabled: '{color.neutral.800}',
      on: '{color.neutral.50}',
    },
  },
  accent: {
    default: '{color.orange.500}',
    hover: '{color.orange.400}',
    pressed: '{color.orange.300}',
    strong: '{color.orange.500}',
    subtle: '{color.orange.900}',
    text: '{color.orange.300}',
    on: '{color.neutral.900}',
  },
  feedback: {
    success: {
      bg: '{color.green.900}',
      border: '{color.green.700}',
      text: '{color.green.200}',
      icon: '{color.green.300}',
    },
    warning: {
      bg: '{color.amber.900}',
      border: '{color.amber.700}',
      text: '{color.amber.200}',
      icon: '{color.amber.300}',
    },
    error: {
      bg: '{color.red.900}',
      border: '{color.red.700}',
      text: '{color.red.200}',
      icon: '{color.red.300}',
    },
    info: {
      bg: '{color.blue.900}',
      border: '{color.blue.700}',
      text: '{color.blue.200}',
      icon: '{color.blue.300}',
    },
  },
  status: {
    draft: {
      bg: '{color.neutral.900}',
      border: '{color.neutral.500}',
      text: '{color.neutral.200}',
    },
    pending: {
      bg: '{color.amber.900}',
      border: '{color.amber.700}',
      text: '{color.amber.200}',
    },
    approved: {
      bg: '{color.green.900}',
      border: '{color.green.700}',
      text: '{color.green.200}',
    },
    rejected: {
      bg: '{color.red.900}',
      border: '{color.red.700}',
      text: '{color.red.200}',
    },
    archived: {
      bg: '{color.neutral.700}',
      border: '{color.neutral.600}',
      text: '{color.neutral.300}',
    },
  },
};

/** Variant A (comparison only): orange main actions. Changes nothing but `action.primary`. */
const lightVariantA: SemanticColorRefs = {
  ...light,
  action: {
    ...light.action,
    primary: {
      default: '{color.orange.700}',
      hover: '{color.orange.800}',
      pressed: '{color.orange.900}',
      disabled: '{color.neutral.200}',
      on: '{color.neutral.0}',
    },
  },
};

/** References, for documentation and Figma export. */
export const semanticRefs = { light, dark, lightVariantA } as const;

export type Elevation = Readonly<Record<keyof typeof elevation, string>>;

export interface SemanticTokens {
  mode: 'light' | 'dark';
  color: SemanticColors;
  elevation: Elevation;
}

/** Dark mode shows elevation with a lighter background (`bg.surface-raised`), not a shadow. */
const noShadows: Elevation = {
  0: elevation[0],
  1: elevation[0],
  2: elevation[0],
  3: elevation[0],
  4: elevation[0],
};

/** Resolved values: the only source for the MUI theme. */
export const semantic = {
  light: { mode: 'light', color: resolveTree<SemanticColorRefs>(light), elevation },
  dark: { mode: 'dark', color: resolveTree(dark), elevation: noShadows },
  lightVariantA: { mode: 'light', color: resolveTree(lightVariantA), elevation },
} as const satisfies Record<string, SemanticTokens>;
