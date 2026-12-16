import type { SemanticColors } from './semantic.ts';

/**
 * Layer 3: component tokens. Add one only when a component needs an exception
 * from the semantic layer.
 */
export const componentTokens = (color: SemanticColors) => ({
  button: {
    // Accent used as text (text/outlined button): `accent.default` fails 4.5:1 on white.
    accent: { text: color.accent.text },
  },
});
