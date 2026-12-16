import { DecoratorHelpers } from '@storybook/addon-themes';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, type Theme } from '@mui/material/styles';
import type { Decorator } from '@storybook/react-vite';
import { createAppTheme } from '../src/theme';
import { semantic, type Density, type SemanticTokens } from '../src/tokens';

const { initializeThemeState, pluckThemeFromContext } = DecoratorHelpers;

// Only letters, digits, spaces, `_` and `-`: other characters break links with the theme.
const colorThemes: Record<string, SemanticTokens> = {
  light: semantic.light,
  dark: semantic.dark,
  'light - wariant A': semantic.lightVariantA,
};

const DEFAULT_THEME = 'light';

/** Toolbar switches that build the theme together with the color theme from addon-themes. */
export const globalTypes = {
  density: {
    description: 'Gęstość',
    toolbar: {
      title: 'Gęstość',
      icon: 'component' as const,
      items: [
        { value: 'comfortable', title: 'Comfortable' },
        { value: 'compact', title: 'Compact' },
      ],
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = { density: 'comfortable' };

const cache = new Map<string, Theme>();

function getTheme(name: string, density: Density): Theme {
  const key = `${name}|${density}`;
  let theme = cache.get(key);
  if (!theme) {
    theme = createAppTheme(colorThemes[name] ?? colorThemes[DEFAULT_THEME], { density });
    cache.set(key, theme);
  }
  return theme;
}

/** `withThemeFromJSXProvider` picks from a fixed list; here the theme is color × density. */
export const withAppTheme = (): Decorator => {
  initializeThemeState(Object.keys(colorThemes), DEFAULT_THEME);

  return (Story, context) => {
    const name =
      context.parameters.themes?.themeOverride || pluckThemeFromContext(context) || DEFAULT_THEME;
    return (
      <ThemeProvider theme={getTheme(name, context.globals.density)}>
        <CssBaseline />
        <Story />
      </ThemeProvider>
    );
  };
};
