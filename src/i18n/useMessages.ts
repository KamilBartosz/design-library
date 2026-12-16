import { useTheme } from '@mui/material/styles';
import { DEFAULT_LOCALE, messages, type Locale, type Messages } from './messages';

/** Locale of the current theme. `pl-PL` when the theme was not built by `createAppTheme`. */
export function useLocale(): Locale {
  return useTheme().locale ?? DEFAULT_LOCALE;
}

/** Library texts in the language of the current theme. */
export function useMessages(): Messages {
  return messages[useLocale()];
}
