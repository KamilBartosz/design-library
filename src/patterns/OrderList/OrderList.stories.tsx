import { expect, fn, screen, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { OrderList } from './OrderList';
import { filterOrders, noFilters, orders } from './orders';

const meta = preview.meta({
  title: 'ERP Patterns/Order list',
  component: OrderList,
  tags: ['new'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    ...figmaDesign('Lista zamówień'),
  },
  args: { initialOrders: orders },
});

/** No `play`: this is the view to click through. */
export const Default = meta.story({});

export const Filtering = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Status' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Oczekuje' }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());

    const pending = filterOrders(orders, { ...noFilters, status: 'pending' });
    await expect(canvas.getByText(`Wyniki: ${pending.length}`)).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Status: Oczekuje' })).toBeInTheDocument();

    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Numer lub kontrahent' }),
      'kontrahent 01',
    );
    const both = filterOrders(pending, { ...noFilters, search: 'kontrahent 01' });
    await expect(canvas.getByText(`Wyniki: ${both.length}`)).toBeInTheDocument();
    await waitFor(() => expect(canvas.getAllByRole('rowheader')).toHaveLength(both.length));
  },
});

export const ClearFilters = meta.story({
  args: { initialFilters: { search: 'kontrahent 01', status: 'pending', warehouse: '' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Wyczyść filtry' }));
    await expect(canvas.getByText('Wyniki: 40')).toBeInTheDocument();
    await expect(canvas.queryByRole('group', { name: 'Aktywne filtry' })).not.toBeInTheDocument();
    await expect(canvas.getByRole('textbox')).toHaveFocus();
  },
});

export const NoResults = meta.story({
  args: { initialFilters: { ...noFilters, search: 'zzz' } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Brak wyników')).toBeInTheDocument();
  },
});

export const BulkActions = meta.story({
  play: async ({ canvas, userEvent }) => {
    const boxes = await canvas.findAllByRole('checkbox', { name: 'Zaznacz wiersz' });
    await userEvent.click(boxes[0]);
    await userEvent.click(boxes[1]);
    await expect(canvas.getByText('Zaznaczono: 2')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Archiwizuj zamówienia' }));
    await expect(canvas.getByText('Zarchiwizowane zamówienia: 2')).toBeInTheDocument();
    await waitFor(() => expect(canvas.getByRole('group', { name: 'Zamówienia' })).toHaveFocus());
  },
});

export const Loading = meta.story({
  args: { initialOrders: [], loading: true },
});

export const Empty = meta.story({
  args: { initialOrders: [] },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { initialOrders: [], error: true, onRetry: fn() },
});
