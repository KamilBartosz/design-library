import { useState, type ComponentProps } from 'react';
import type { GridRowId } from '@mui/x-data-grid';
import { expect, fn, waitFor } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Button } from '../../components/Button';
import { orders, type Order } from '../OrderList/orders';
import { useOrderColumns } from '../OrderList/useOrderColumns';
import { DataTable } from './DataTable';

type Args = ComponentProps<typeof DataTable<Order>>;

const mobileHiddenFields = ['date', 'warehouse'];
const firstPage = { pagination: { paginationModel: { pageSize: 10 } } };

/** The columns depend on the language, so a hook builds them. */
function OrderTable(args: Args) {
  const columns = useOrderColumns();
  return <DataTable {...args} columns={columns} />;
}

function SelectableOrderTable(args: Args) {
  const [selectedIds, setSelectedIds] = useState<readonly GridRowId[]>(args.selectedIds ?? []);
  return (
    <OrderTable
      {...args}
      selectedIds={selectedIds}
      onSelectionChange={(ids) => {
        setSelectedIds(ids);
        args.onSelectionChange?.(ids);
      }}
    />
  );
}

const meta = preview.meta({
  title: 'ERP Patterns/DataTable',
  component: DataTable<Order>,
  tags: ['new'],
  parameters: {
    ...ownProps(DataTable, [
      'label',
      'rows',
      'columns',
      'loading',
      'error',
      'onRetry',
      'filtered',
      'onClearFilters',
      'emptyTitle',
      'emptyDescription',
      'emptyAction',
      'mobileHiddenFields',
      'selectedIds',
      'onSelectionChange',
      'bulkActions',
    ]),
    ...figmaDesign('DataTable'),
  },
  args: {
    label: 'Zamówienia',
    rows: orders,
    columns: [],
    mobileHiddenFields,
    initialState: firstPage,
  },
  render: (args) => <OrderTable {...args} />,
});

export const Default = meta.story({});

export const Sorting = meta.story({
  play: async ({ canvas, userEvent }) => {
    const header = await canvas.findByRole('columnheader', { name: /Kontrahent/ });
    await userEvent.click(header);
    await waitFor(() => expect(header).toHaveAttribute('aria-sort', 'ascending'));
    await waitFor(() =>
      expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Kontrahent 01'),
    );
    await userEvent.click(header);
    await waitFor(() => expect(header).toHaveAttribute('aria-sort', 'descending'));
    await waitFor(() =>
      expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Kontrahent 18'),
    );
  },
});

export const Keyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const header = await canvas.findByRole('columnheader', { name: /Numer/ });
    await userEvent.tab();
    await expect(header).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(header).toHaveAttribute('aria-sort', 'ascending'));
    // The focus goes from the cell to the link inside it.
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() =>
      expect(canvas.getByRole('link', { name: 'ZAM/2026/1001' })).toHaveFocus(),
    );
  },
});

export const Pagination = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('1–10 z 40')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Przejdź do następnej strony' }));
    await expect(await canvas.findByText('11–20 z 40')).toBeInTheDocument();
  },
});

export const Hover = meta.story({
  parameters: { pseudo: { hover: ['.MuiDataGrid-row[data-rowindex="1"]'] } },
});

export const Selection = meta.story({
  args: {
    onSelectionChange: fn(),
    bulkActions: (
      <Button size="small" variant="outlined">
        Archiwizuj zamówienia
      </Button>
    ),
  },
  render: (args) => <SelectableOrderTable {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const boxes = await canvas.findAllByRole('checkbox', { name: 'Zaznacz wiersz' });
    await userEvent.click(boxes[0]);
    await userEvent.click(boxes[1]);
    await userEvent.click(boxes[2]);
    await expect(canvas.getByText('Zaznaczono: 3')).toBeInTheDocument();
    await expect(args.onSelectionChange).toHaveBeenCalledTimes(3);
  },
});

export const ClearSelection = meta.story({
  args: { selectedIds: [orders[0].id, orders[1].id], onSelectionChange: fn() },
  render: (args) => <SelectableOrderTable {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Odznacz wszystkie' }));
    await expect(args.onSelectionChange).toHaveBeenCalledWith([]);
    await waitFor(() => expect(canvas.getByRole('group', { name: 'Zamówienia' })).toHaveFocus());
  },
});

export const Loading = meta.story({
  args: { rows: [], loading: true },
});

export const Refreshing = meta.story({
  args: { loading: true },
});

export const Empty = meta.story({
  args: {
    rows: [],
    emptyTitle: 'Nie ma jeszcze zamówień',
    emptyDescription: 'Dodaj pierwsze zamówienie albo zaimportuj je z pliku.',
    emptyAction: <Button>Dodaj zamówienie</Button>,
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Nie ma jeszcze zamówień')).toBeInTheDocument();
  },
});

export const NoResults = meta.story({
  args: { rows: [], filtered: true, onClearFilters: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText('Brak wyników')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Wyczyść filtry' }));
    await expect(args.onClearFilters).toHaveBeenCalledTimes(1);
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { rows: [], error: true, onRetry: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('Nie udało się wczytać danych');
    await expect(canvas.queryByRole('grid')).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Ponów' }));
    await expect(args.onRetry).toHaveBeenCalledTimes(1);
  },
});

export const ErrorWithRows = meta.story({
  args: {
    error: 'Widzisz dane sprzed ostatniego odświeżenia. Spróbuj ponownie.',
    onRetry: fn(),
  },
});
