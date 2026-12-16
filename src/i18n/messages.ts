export type Locale = 'pl-PL' | 'en-US';

export const DEFAULT_LOCALE: Locale = 'pl-PL';

export interface Messages {
  close: string;
  noOptions: string;
  status: Record<'draft' | 'pending' | 'approved' | 'rejected' | 'archived', string>;
}

/** Texts built into the library. Everything else comes from the app through props. */
export const messages: Record<Locale, Messages> = {
  'pl-PL': {
    close: 'Zamknij',
    noOptions: 'Brak opcji',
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
    status: {
      draft: 'Draft',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      archived: 'Archived',
    },
  },
};
