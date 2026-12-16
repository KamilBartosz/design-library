import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  staticDirs: ['../public'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    '@storybook/addon-designs',
    'storybook-addon-pseudo-states',
    'storybook-addon-tag-badges',
  ],
  framework: '@storybook/react-vite',
  storySorts: [
    {
      order: [
        'Introduction',
        'Foundations',
        ['Colors', 'Typography', 'Spacing', 'Radius', 'Elevation', 'Language', 'Tokens', 'MUI'],
        'Components',
        'ERP Patterns',
        ['Order list', 'PageHeader', 'FilterBar', 'DataTable'],
        'Mobile',
        'Changelog',
      ],
    },
  ],
});
