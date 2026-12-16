import { enUS, plPL } from '@mui/material/locale';
import { createTheme, type Theme, type ThemeOptions } from '@mui/material/styles';
import { enUS as gridEnUS, plPL as gridPlPL } from '@mui/x-data-grid/locales';
import { dataGridTexts } from '../i18n/dataGrid';
import { DEFAULT_LOCALE, type Locale } from '../i18n/messages';
import {
  density as densityTokens,
  global,
  semantic,
  type Density,
  type SemanticTokens,
} from '../tokens';
import './augmentation';
import { createComponents } from './components';

type TypographyName = keyof typeof global.typography;
type FeedbackColor = SemanticTokens['color']['feedback']['error'];

const HTML_FONT_SIZE = 16;

const muiLocales = { 'pl-PL': plPL, 'en-US': enUS } satisfies Record<Locale, object>;
const gridLocales = { 'pl-PL': gridPlPL, 'en-US': gridEnUS } satisfies Record<Locale, object>;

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

export interface AppThemeOptions {
  /** Height of fields, buttons and table rows. Default: `comfortable`. */
  density?: Density;
  /** Language of the texts built into MUI and the library. Default: `pl-PL`. */
  locale?: Locale;
}

/**
 * Builds the MUI theme from semantic tokens. No raw values here:
 * to change a color or a size, edit `src/tokens/`.
 */
export function createAppTheme(
  { mode, color, elevation }: SemanticTokens,
  { density = 'comfortable', locale = DEFAULT_LOCALE }: AppThemeOptions = {},
): Theme {
  const { action, accent, feedback } = color;
  const { duration, easing } = global.motion;

  const feedbackPalette = (token: FeedbackColor) => ({
    main: token.icon,
    dark: token.text,
    light: token.border,
    contrastText: color.text.inverse,
  });

  const options: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: action.primary.default,
        // MUI uses `dark` as the hover background of filled buttons.
        dark: action.primary.hover,
        light: action.primary.pressed,
        contrastText: action.primary.on,
      },
      // Neutral: the brand color must not compete with the main action.
      secondary: {
        main: color.text.secondary,
        dark: color.text.primary,
        light: color.border.strong,
        contrastText: color.text.inverse,
      },
      accent: {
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
      DataGrid: { bg: color.bg.surface, headerBg: color.bg.subtle, pinnedBg: color.bg.surface },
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
    components: createComponents(color, densityTokens[density]),
    tokens: {
      color,
      density: densityTokens,
      activeDensity: density,
      radius: global.radius,
    },
    locale,
  };

  return createTheme(options, muiLocales[locale], gridLocales[locale], {
    components: { MuiDataGrid: { defaultProps: { localeText: dataGridTexts[locale] } } },
  });
}

export const lightTheme = createAppTheme(semantic.light);
export const darkTheme = createAppTheme(semantic.dark);
/** Variant A (comparison only): orange main actions. */
export const lightVariantATheme = createAppTheme(semantic.lightVariantA);
