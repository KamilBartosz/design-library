import SearchIcon from '@mui/icons-material/Search';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { expect, fn } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Button } from '../Button';
import { TextField } from './TextField';

const meta = preview.meta({
  title: 'Components/TextField',
  component: TextField,
  tags: ['new'],
  parameters: {
    ...ownProps(TextField, [
      'label',
      'value',
      'defaultValue',
      'onChange',
      'helperText',
      'error',
      'required',
      'disabled',
      'readOnly',
      'startAdornment',
      'endAdornment',
      'numeric',
      'multiline',
      'minRows',
      'maxRows',
      'rows',
      'placeholder',
      'type',
      'fullWidth',
      'slotProps',
    ]),
    ...figmaDesign('TextField'),
  },
  args: {
    label: 'Numer zamówienia',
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
    const input = canvas.getByRole('textbox', { name: 'Numer zamówienia' });
    await userEvent.type(input, 'ZAM/2026/0123');
    await expect(input).toHaveValue('ZAM/2026/0123');
    await expect(args.onChange).toHaveBeenCalled();
  },
});

export const HelperText = meta.story({
  args: { helperText: 'Znajdziesz go na potwierdzeniu zamówienia' },
});

export const Required = meta.story({
  args: { required: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeRequired();
  },
});

export const Hover = meta.story({
  args: { defaultValue: 'ZAM/2026/0123' },
  parameters: { pseudo: { hover: ['.MuiOutlinedInput-root'] } },
});

export const Focus = meta.story({
  // `focused` keeps the look after a click elsewhere.
  args: { defaultValue: 'ZAM/2026/0123', focused: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('textbox')).toHaveFocus();
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    label: 'NIP',
    defaultValue: '12345',
    error: true,
    helperText: 'Podaj NIP w formacie 10 cyfr',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'NIP' });
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription('Podaj NIP w formacie 10 cyfr');
  },
});

export const Disabled = meta.story({
  args: { defaultValue: 'ZAM/2026/0123', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeDisabled();
  },
});

export const ReadOnly = meta.story({
  args: { defaultValue: 'ZAM/2026/0123', readOnly: true },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'x');
    await expect(input).toHaveValue('ZAM/2026/0123');
    // Leave the field, so the story shows the resting state.
    await userEvent.tab();
  },
});

export const WithIcon = meta.story({
  args: {
    label: 'Szukaj zamówienia',
    startAdornment: <SearchIcon fontSize="small" />,
  },
});

export const Numeric = meta.story({
  args: { label: 'Waga', defaultValue: '1250,5', numeric: true, endAdornment: 'kg' },
});

export const Multiline = meta.story({
  args: {
    label: 'Uwagi do dostawy',
    defaultValue: 'Rozładunek od strony magazynu B. Kontakt z brygadzistą przed przyjazdem.',
    multiline: true,
    minRows: 3,
  },
});

export const FormRow = meta.story({
  name: 'Form row',
  render: (args) => (
    <Stack direction="row" spacing={2}>
      <TextField {...args} />
      <Button>Szukaj</Button>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox').parentElement!;
    const button = canvas.getByRole('button', { name: 'Szukaj' });
    await expect(button.offsetHeight).toBe(field.offsetHeight);
  },
});

export const ReadOnlyFocus = meta.story({
  args: { defaultValue: 'ZAM/2026/0123', readOnly: true, focused: true },
});
