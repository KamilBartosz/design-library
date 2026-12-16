import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeFromJSXProvider } from '@storybook/addon-themes';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import '@fontsource/roboto-mono/400.css';

import { darkTheme, lightTheme, lightVariantATheme } from '../src/theme';

export default definePreview({
  addons: [addonDocs(), addonA11y(), addonThemes()],
  decorators: [
    // Docs pages stay light, so samples bring their own themed background there.
    (Story, { viewMode }) =>
      viewMode === 'docs' ? (
        <Box sx={{ bgcolor: 'background.paper', color: 'text.primary', p: 4, mb: 4 }}>
          <Story />
        </Box>
      ) : (
        <Story />
      ),
    withThemeFromJSXProvider({
      themes: {
        light: lightTheme,
        dark: darkTheme,
        // Only letters, digits, spaces, `_` and `-`: other characters break links with the theme.
        'light - wariant A': lightVariantATheme,
      },
      defaultTheme: 'light',
      Provider: ThemeProvider,
      GlobalStyles: CssBaseline,
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'error' = naruszenia WCAG blokują testy; 'todo' = tylko ostrzeżenia
      test: 'error',
    },
  },
});
