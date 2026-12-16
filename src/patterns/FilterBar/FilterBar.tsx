import { forwardRef, useEffect, useRef } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Select, type SelectOption } from '@/components/Select';
import { TextField } from '@/components/TextField';
import { formatNumber, useLocale, useMessages } from '@/i18n';

export interface FilterField {
  /** Key passed to `onFilterChange`. */
  name: string;
  label: string;
  options: SelectOption[];
  /** Selected option, `''` when the filter is off. */
  value: SelectOption['value'];
  /** Text of the „off” option, e.g. „Wszystkie magazyny”. */
  emptyLabel: string;
}

export interface FilterBarProps {
  /** Label of the search field. Say what it searches, e.g. „Szukaj numeru lub kontrahenta”. */
  searchLabel: string;
  /** Text in the search field. */
  search: string;
  /** Called on every key. Delay the request in the app, not here. */
  onSearchChange: (value: string) => void;
  /** Filters with a list of options. */
  filters: FilterField[];
  /** Called with the name of the filter and the new value (`''` when it is turned off). */
  onFilterChange: (name: string, value: SelectOption['value']) => void;
  /** Turns off the search and all filters. */
  onClear: () => void;
  /** Number of rows after filtering. Leave empty while loading. */
  resultCount?: number;
}

/** Search and filters above a table. The state of the filters is in the app. */
export const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>(function FilterBar(
  { searchLabel, search, onSearchChange, filters, onFilterChange, onClear, resultCount },
  ref,
) {
  const { filters: texts } = useMessages();
  const locale = useLocale();
  const theme = useTheme();
  const searchRef = useRef<HTMLInputElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const removedIndex = useRef<number | null>(null);

  const active = [
    ...(search.trim()
      ? [{ name: '', label: `${searchLabel}: ${search}`, remove: () => onSearchChange('') }]
      : []),
    ...filters
      .filter(({ value }) => value !== '')
      .map(({ name, label, value, options }) => ({
        name,
        label: `${label}: ${options.find((option) => option.value === value)?.label ?? value}`,
        remove: () => onFilterChange(name, ''),
      })),
  ];

  // A removed chip takes the focus with it: move it to the next chip, or to the search field.
  useEffect(() => {
    if (removedIndex.current === null) return;
    const chips = chipsRef.current?.querySelectorAll<HTMLElement>('.MuiChip-root') ?? [];
    const next = chips[Math.min(removedIndex.current, chips.length - 1)] ?? searchRef.current;
    removedIndex.current = null;
    next?.focus();
  }, [active.length]);

  return (
    <Stack ref={ref} role="search" aria-label={texts.label} spacing={2}>
      <Stack direction={{ xs: 'column', sm: 'row' }} useFlexGap spacing={3} sx={{ flexWrap: 'wrap' }}>
        <TextField
          label={searchLabel}
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          startAdornment={<SearchIcon fontSize="small" />}
          slotProps={{ htmlInput: { ref: searchRef, autoComplete: 'off' } }}
          sx={{ flex: { sm: '1 1 280px' }, maxWidth: { sm: 400 } }}
        />
        {filters.map(({ name, label, options, value, emptyLabel }) => (
          <Select
            key={name}
            label={label}
            options={options}
            value={value}
            emptyLabel={emptyLabel}
            onChange={(event) => onFilterChange(name, event.target.value)}
            sx={{ flex: { sm: '0 1 220px' } }}
          />
        ))}
      </Stack>

      {/* Always rendered, so the table does not jump when the first filter is set. */}
      <Stack
        direction="row"
        useFlexGap
        spacing={2}
        sx={{
          flexWrap: 'wrap',
          alignItems: 'center',
          minHeight: theme.tokens.density[theme.tokens.activeDensity]['control-height-sm'],
        }}
      >
        <Typography role="status" color="textSecondary" sx={{ fontVariantNumeric: 'tabular-nums' }}>
          {resultCount !== undefined && texts.results(formatNumber(resultCount, locale))}
        </Typography>
        {active.length > 0 && (
          <>
            <Stack
              ref={chipsRef}
              role="group"
              aria-label={texts.active}
              direction="row"
              useFlexGap
              spacing={2}
              sx={{ flexWrap: 'wrap', minWidth: 0 }}
            >
              {active.map(({ name, label, remove }, index) => (
                <Chip
                  key={name}
                  label={label}
                  onDelete={() => {
                    removedIndex.current = index;
                    remove();
                  }}
                />
              ))}
            </Stack>
            <Button
              size="small"
              variant="text"
              onClick={() => {
                searchRef.current?.focus();
                onClear();
              }}
            >
              {texts.clear}
            </Button>
          </>
        )}
      </Stack>
    </Stack>
  );
});
