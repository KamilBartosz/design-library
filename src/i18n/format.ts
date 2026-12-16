import { DEFAULT_LOCALE, type Locale } from './messages';

const CURRENCY: Record<Locale, string> = { 'pl-PL': 'PLN', 'en-US': 'USD' };

/** `16.12.2026` / `12/16/2026` */
export const formatDate = (date: Date, locale: Locale = DEFAULT_LOCALE) =>
  new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(
    date,
  );

/** `23:59` / `11:59 PM` */
export const formatTime = (date: Date, locale: Locale = DEFAULT_LOCALE) =>
  new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(date);

/** `1 234,56` / `1,234.56` */
export const formatNumber = (
  value: number,
  locale: Locale = DEFAULT_LOCALE,
  options?: Intl.NumberFormatOptions,
) =>
  // Polish skips the separator in 4-digit numbers by default; in tables columns must line up.
  new Intl.NumberFormat(locale, { useGrouping: 'always', ...options }).format(value);

/**
 * `1 234,56 zł` / `$1,234.56`. The amount is not converted:
 * pass the `currency` of the document, not of the user.
 */
export const formatCurrency = (
  value: number,
  locale: Locale = DEFAULT_LOCALE,
  currency: string = CURRENCY[locale],
) => formatNumber(value, locale, { style: 'currency', currency });
