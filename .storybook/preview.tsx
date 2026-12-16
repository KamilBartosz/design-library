import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDesigns from '@storybook/addon-designs';
import addonDocs from '@storybook/addon-docs';
import addonThemes from '@storybook/addon-themes';
import addonPseudoStates from 'storybook-addon-pseudo-states';
import addonTagBadges from 'storybook-addon-tag-badges';
import Box from '@mui/material/Box';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import '@fontsource/roboto-mono/400.css';

import { globalTypes, initialGlobals, withAppTheme } from './withAppTheme';

export default definePreview({
  addons: [
    addonDocs(),
    addonA11y(),
    addonThemes(),
    addonDesigns(),
    addonPseudoStates(),
    addonTagBadges(),
  ],
  globalTypes,
  initialGlobals,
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
    withAppTheme(),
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
