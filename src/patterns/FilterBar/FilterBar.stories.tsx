import { useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { warehouses } from '../OrderList/orders';
import { FilterBar, type FilterBarProps } from './FilterBar';

/** Plays the role of the app: keeps the state of the filters. */
function FilterBarWithState({
  search: initialSearch,
  filters: initialFilters,
  onSearchChange,
  onFilterChange,
  onClear,
  ...props
}: FilterBarProps) {
  const [search, setSearch] = useState(initialSearch);
  const [filters, setFilters] = useState(initialFilters);
  return (
    <FilterBar
      {...props}
      search={search}
      onSearchChange={(value) => {
        setSearch(value);
        onSearchChange(value);
      }}
      filters={filters}
      onFilterChange={(name, value) => {
        setFilters((current) =>
          current.map((filter) => (filter.name === name ? { ...filter, value } : filter)),
        );
        onFilterChange(name, value);
      }}
      onClear={() => {
        setSearch('');
        setFilters((current) => current.map((filter) => ({ ...filter, value: '' })));
        onClear();
      }}
    />
  );
}

const filters = [
  {
    name: 'status',
    label: 'Status',
    value: '',
    emptyLabel: 'Wszystkie statusy',
    options: [
      { value: 'pending', label: 'Oczekuje' },
      { value: 'approved', label: 'Zatwierdzone' },
    ],
  },
  {
    name: 'warehouse',
    label: 'Magazyn',
    value: '',
    emptyLabel: 'Wszystkie magazyny',
    options: warehouses,
  },
];

const activeFilters = [
  { ...filters[0], value: 'pending' },
  { ...filters[1], value: 'north' },
];

const meta = preview.meta({
  title: 'ERP Patterns/FilterBar',
  component: FilterBar,
  tags: ['new'],
  parameters: {
    ...ownProps(FilterBar, [
      'searchLabel',
      'search',
      'onSearchChange',
      'filters',
      'onFilterChange',
      'onClear',
      'resultCount',
    ]),
    ...figmaDesign('FilterBar'),
  },
  args: {
    searchLabel: 'Numer lub kontrahent',
    search: '',
    filters,
    resultCount: 40,
    onSearchChange: fn(),
    onFilterChange: fn(),
    onClear: fn(),
  },
  render: (args) => <FilterBarWithState {...args} />,
});

export const Default = meta.story({});

export const Active = meta.story({
  args: { search: 'Kontrahent 01', filters: activeFilters, resultCount: 3 },
});

export const RemoveFilter = meta.story({
  args: { filters: activeFilters, resultCount: 5 },
  play: async ({ canvas, userEvent, args }) => {
    const status = canvas.getByRole('button', { name: 'Status: Oczekuje' });
    status.focus();
    await userEvent.keyboard('{Delete}');
    await expect(args.onFilterChange).toHaveBeenCalledWith('status', '');
    await expect(status).not.toBeInTheDocument();
    // The focus goes to the next filter, then to the search field.
    const warehouse = canvas.getByRole('button', { name: 'Magazyn: Północ' });
    await waitFor(() => expect(warehouse).toHaveFocus());
    await userEvent.keyboard('{Delete}');
    await waitFor(() => expect(canvas.getByRole('textbox')).toHaveFocus());
  },
});

export const Clear = meta.story({
  args: { search: 'Kontrahent 01', filters: activeFilters, resultCount: 3 },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Wyczyść filtry' }));
    await expect(args.onClear).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole('textbox')).toHaveValue('');
    await expect(canvas.queryByRole('group', { name: 'Aktywne filtry' })).not.toBeInTheDocument();
    await expect(canvas.getByRole('textbox')).toHaveFocus();
  },
});

export const WithoutResultCount = meta.story({
  args: { filters: activeFilters, resultCount: undefined },
});
