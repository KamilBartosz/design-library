import { createTheme, type Theme } from '@mui/material/styles';
import { componentTokens, density, global, semantic, type SemanticTokens } from '../tokens';
import './augmentation';

type TypographyName = keyof typeof global.typography;
type FeedbackColor = SemanticTokens['color']['feedback']['error'];

const HTML_FONT_SIZE = 16;

const textStyle = (name: TypographyName) => {
  const { family, size, lineHeight, weight } = global.typography[name];
  return {
    fontFamily: global.fontFamily[family],
    fontSize: `${size / HTML_FONT_SIZE}rem`,
    lineHeight: lineHeight / size,
    fontWeight: weight,
    letterSpacing: 0,
  };
};

/** MUI has 25 shadow levels, the library has 5. */
const toMuiShadows = (elevation: SemanticTokens['elevation']) =>
  Array.from({ length: 25 }, (_, level) => {
    if (level === 0) return elevation[0];
    if (level === 1) return elevation[1];
    if (level <= 4) return elevation[2];
    if (level <= 8) return elevation[3];
    return elevation[4];
  }) as Theme['shadows'];

/**
 * Builds the MUI theme from semantic tokens. No raw values here:
 * to change a color or a size, edit `src/tokens/`.
 */
export function createAppTheme({ mode, color, elevation }: SemanticTokens): Theme {
  const { action, accent, feedback } = color;
  const component = componentTokens(color);
  const { duration, easing } = global.motion;

  const feedbackPalette = (token: FeedbackColor) => ({
    main: token.icon,
    dark: token.text,
    light: token.border,
    contrastText: color.text.inverse,
  });

  return createTheme({
    palette: {
      mode,
      primary: {
        main: action.primary.default,
        // MUI uses `dark` as the hover background of filled buttons.
        dark: action.primary.hover,
        light: action.primary.pressed,
        contrastText: action.primary.on,
      },
      secondary: {
        main: accent.default,
        dark: accent.hover,
        light: accent.pressed,
        contrastText: accent.on,
      },
      error: feedbackPalette(feedback.error),
      warning: feedbackPalette(feedback.warning),
      info: feedbackPalette(feedback.info),
      success: feedbackPalette(feedback.success),
      text: {
        primary: color.text.primary,
        secondary: color.text.secondary,
        disabled: color.text.disabled,
      },
      background: { default: color.bg.canvas, paper: color.bg.surface },
      divider: color.border.default,
      action: {
        active: color.text.secondary,
        hover: action.neutral.hover,
        selected: action.neutral.pressed,
        focus: action.neutral.hover,
        disabled: color.text.disabled,
        disabledBackground: action.primary.disabled,
      },
    },
    typography: {
      fontFamily: global.fontFamily.sans,
      htmlFontSize: HTML_FONT_SIZE,
      display: textStyle('display'),
      h1: textStyle('h1'),
      h2: textStyle('h2'),
      h3: textStyle('h3'),
      h4: textStyle('h4'),
      h5: textStyle('h4'),
      h6: textStyle('h4'),
      subtitle1: textStyle('subtitle'),
      subtitle2: textStyle('subtitle'),
      // MUI uses body1 in fields and body2 in tables: both are body-md (14px).
      body1: textStyle('body-md'),
      body2: textStyle('body-md'),
      bodySm: textStyle('body-sm'),
      label: textStyle('label'),
      overline: { ...textStyle('label'), textTransform: 'none' },
      caption: textStyle('caption'),
      button: { ...textStyle('subtitle'), textTransform: 'none' },
      code: textStyle('code'),
    },
    spacing: global.space[1],
    shape: { borderRadius: global.radius.sm },
    shadows: toMuiShadows(elevation),
    transitions: {
      duration: {
        shortest: duration.fast,
        shorter: duration.fast,
        short: duration.normal,
        standard: duration.normal,
        complex: duration.slow,
        enteringScreen: duration.normal,
        leavingScreen: duration.fast,
      },
      easing: { easeInOut: easing.standard },
    },
    motion: { reducedMotion: 'system' },
    focusVisible: {
      outlineColor: color.border.focus,
      outlineWidth: global.borderWidth.focus,
      outlineOffset: global.borderWidth.focus,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          // Native elements outside MUI. Zero specificity: MUI components keep their own ring.
          ':where(:focus-visible)': {
            outline: `${global.borderWidth.focus}px solid ${color.border.focus}`,
            outlineOffset: global.borderWidth.focus,
          },
        },
      },
      MuiTypography: {
        defaultProps: {
          variantMapping: { display: 'h1', bodySm: 'p', label: 'span', code: 'code' },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            // MUI tints dark surfaces by elevation; here it is the `surface-raised` token.
            backgroundImage: 'none',
            variants: [
              {
                props: ({ ownerState }) =>
                  ownerState.variant !== 'outlined' && ownerState.elevation !== 0,
                style: { backgroundColor: color.bg['surface-raised'] },
              },
            ],
          },
        },
      },
      MuiLink: {
        styleOverrides: { root: { color: color.text.link } },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            variants: [
              {
                props: ({ ownerState }) =>
                  ownerState.color === 'secondary' && ownerState.variant !== 'contained',
                style: { color: component.button.accent.text },
              },
            ],
          },
        },
      },
    },
    tokens: { color, density, radius: global.radius },
  });
}

export const lightTheme = createAppTheme(semantic.light);
export const darkTheme = createAppTheme(semantic.dark);
/** Variant A (comparison only): orange main actions. */
export const lightVariantATheme = createAppTheme(semantic.lightVariantA);
