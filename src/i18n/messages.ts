export type Locale = 'pl-PL' | 'en-US';

export const DEFAULT_LOCALE: Locale = 'pl-PL';

export interface Messages {
  close: string;
  noOptions: string;
  retry: string;
  breadcrumbs: string;
  filters: {
    label: string;
    active: string;
    clear: string;
    results: (count: string) => string;
  };
  table: {
    noRows: string;
    noResults: string;
    noResultsHint: string;
    error: string;
    errorHint: string;
    selectHint: string;
    selected: (count: string) => string;
    clearSelection: string;
  };
  status: Record<'draft' | 'pending' | 'approved' | 'rejected' | 'archived', string>;
}

/** Texts built into the library. Everything else comes from the app through props. */
export const messages: Record<Locale, Messages> = {
  'pl-PL': {
    close: 'Zamknij',
    noOptions: 'Brak opcji',
    retry: 'Ponów',
    breadcrumbs: 'Ścieżka nawigacji',
    filters: {
      label: 'Filtry',
      active: 'Aktywne filtry',
      clear: 'Wyczyść filtry',
      results: (count) => `Wyniki: ${count}`,
    },
    table: {
      noRows: 'Brak danych',
      noResults: 'Brak wyników',
      noResultsHint: 'Żaden wiersz nie pasuje do filtrów. Zmień je lub wyczyść.',
      error: 'Nie udało się wczytać danych',
      errorHint: 'Sprawdź połączenie i spróbuj ponownie.',
      selectHint: 'Zaznacz wiersze, aby użyć akcji zbiorczych',
      selected: (count) => `Zaznaczono: ${count}`,
      clearSelection: 'Odznacz wszystkie',
    },
    status: {
      draft: 'Wersja robocza',
      pending: 'Oczekuje',
      approved: 'Zatwierdzone',
      rejected: 'Odrzucone',
      archived: 'Zarchiwizowane',
    },
  },
  'en-US': {
    close: 'Close',
    noOptions: 'No options',
    retry: 'Try again',
    breadcrumbs: 'Breadcrumbs',
    filters: {
      label: 'Filters',
      active: 'Active filters',
      clear: 'Clear filters',
      results: (count) => `Results: ${count}`,
    },
    table: {
      noRows: 'No data',
      noResults: 'No results',
      noResultsHint: 'No row matches the filters. Change or clear them.',
      error: 'Could not load the data',
      errorHint: 'Check your connection and try again.',
      selectHint: 'Select rows to use bulk actions',
      selected: (count) => `Selected: ${count}`,
      clearSelection: 'Clear selection',
    },
    status: {
      draft: 'Draft',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      archived: 'Archived',
    },
  },
};
