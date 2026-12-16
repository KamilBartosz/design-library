import type { GridLocaleText } from '@mui/x-data-grid';
import type { Locale } from './messages';

/** Data Grid texts missing in the MUI translation. Only the ones visible in `DataTable`. */
export const dataGridTexts: Record<Locale, Partial<GridLocaleText>> = {
  'pl-PL': {
    columnHeaderSortIconAriaLabel: (columnName, direction) => {
      if (direction === 'asc') return `Sortuj rosnąco: ${columnName}`;
      if (direction === 'desc') return `Sortuj malejąco: ${columnName}`;
      return `Usuń sortowanie: ${columnName}`;
    },
    emptyCellLabel: 'Puste',
  },
  'en-US': {},
};
