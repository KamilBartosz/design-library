import Box from '@mui/material/Box';
import { expect, fn, screen, waitFor } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Select } from './Select';

const warehouses = [
  { value: 'north', label: 'Magazyn Północ' },
  { value: 'south', label: 'Magazyn Południe' },
  { value: 'transit', label: 'Magazyn przeładunkowy' },
  { value: 'returns', label: 'Magazyn zwrotów (zamknięty)', disabled: true },
];

const meta = preview.meta({
  title: 'Components/Select',
  component: Select,
  tags: ['new'],
  parameters: {
    ...ownProps(Select, [
      'options',
      'label',
      'value',
      'defaultValue',
      'onChange',
      'emptyLabel',
      'noOptionsText',
      'helperText',
      'error',
      'required',
      'disabled',
      'readOnly',
      'fullWidth',
      'slotProps',
    ]),
    ...figmaDesign('Select'),
  },
  args: {
    label: 'Magazyn',
    options: warehouses,
    fullWidth: true,
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <Box sx={{ maxWidth: 360 }}>
        <Story />
      </Box>
    ),
  ],
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const select = canvas.getByRole('combobox', { name: 'Magazyn' });
    await userEvent.click(select);
    await userEvent.click(await screen.findByRole('option', { name: 'Magazyn Południe' }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(select).toHaveTextContent('Magazyn Południe');
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
});

export const Keyboard = meta.story({
  args: { defaultValue: 'north' },
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox');
    await userEvent.tab();
    await expect(select).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('listbox');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(select).toHaveTextContent('Magazyn Południe');
    await expect(select).toHaveFocus();
  },
});

export const Open = meta.story({
  args: { defaultValue: 'south' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox'));
    await expect(await screen.findByRole('option', { selected: true })).toHaveTextContent(
      'Magazyn Południe',
    );
  },
});

export const WithEmptyOption = meta.story({
  args: { emptyLabel: 'Wszystkie magazyny' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toHaveTextContent('Wszystkie magazyny');
  },
});

export const NoOptions = meta.story({
  args: { options: [], noOptionsText: 'Brak magazynów. Dodaj pierwszy w ustawieniach.' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox'));
    await expect(await screen.findByRole('option')).toHaveAttribute('aria-disabled', 'true');
  },
});

export const HelperText = meta.story({
  args: { helperText: 'Miejsce, z którego wyjedzie towar' },
});

export const Required = meta.story({
  args: { required: true },
});

export const Hover = meta.story({
  args: { defaultValue: 'north' },
  parameters: { pseudo: { hover: ['.MuiOutlinedInput-root'] } },
});

export const Focus = meta.story({
  // `focused` keeps the look after a click elsewhere.
  args: { defaultValue: 'north', focused: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('combobox')).toHaveFocus();
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { error: true, required: true, helperText: 'Wybierz magazyn, aby zapisać zamówienie' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toHaveAccessibleDescription(
      'Wybierz magazyn, aby zapisać zamówienie',
    );
  },
});

export const Disabled = meta.story({
  args: { defaultValue: 'north', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toHaveAttribute('aria-disabled', 'true');
  },
});

export const ReadOnly = meta.story({
  args: { defaultValue: 'north', readOnly: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox'));
    await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    // Leave the field, so the story shows the resting state.
    await userEvent.tab();
  },
});

export const ReadOnlyFocus = meta.story({
  args: { defaultValue: 'north', readOnly: true, focused: true },
});
