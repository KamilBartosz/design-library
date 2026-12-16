import { themes } from 'storybook/theming';

// Panel Storybooka sam dobiera jasny lub ciemny motyw z ustawień systemu.
// Motywu nie zmieniamy, dobieramy tylko wersję logo czytelną na danym tle.
const isDark = themes.normal.base === 'dark';

export const panelTheme = {
  ...themes.normal,
  brandTitle: 'Design Library',
  brandImage: isDark ? './logo-light.svg' : './logo-dark.svg',
  brandUrl: './',
  brandTarget: '_self',
};
