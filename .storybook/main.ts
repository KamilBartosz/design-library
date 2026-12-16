import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes'],
  framework: '@storybook/react-vite',
  storySorts: [
    {
      order: [
        'Introduction',
        'Foundations',
        ['Colors', 'Typography', 'Spacing', 'Radius', 'Elevation', 'Tokens', 'MUI'],
        'Components',
        'ERP Patterns',
        'Mobile',
        'Changelog',
      ],
    },
  ],
});
