import { addons } from 'storybook/manager-api';
import { defaultConfig, type TagBadgeParameters } from 'storybook-addon-tag-badges/manager-helpers';

addons.setConfig({
  tagBadges: [
    {
      tags: 'updated',
      badge: {
        text: 'updated',
        style: 'blue',
        tooltip: 'Zmieniony w ciągu ostatnich 30 dni. Szczegóły: Changelog.',
      },
    },
    {
      tags: 'new',
      badge: {
        text: 'new',
        style: 'green',
        tooltip: 'Dodany w ciągu ostatnich 30 dni. Szczegóły: Changelog.',
      },
    },
    ...defaultConfig,
  ] satisfies TagBadgeParameters,
});
