import { useState } from 'react';
import Stack from '@mui/material/Stack';
import { expect, fn } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Checkbox } from './Checkbox';

const meta = preview.meta({
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['new'],
  parameters: {
    ...ownProps(Checkbox, [
      'label',
      'checked',
      'defaultChecked',
      'onChange',
      'indeterminate',
      'helperText',
      'error',
      'required',
      'disabled',
      'slotProps',
    ]),
    ...figmaDesign('Checkbox'),
  },
  args: { label: 'Dołącz fakturę do przesyłki', onChange: fn() },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Dołącz fakturę do przesyłki' });
    await userEvent.click(canvas.getByText('Dołącz fakturę do przesyłki'));
    await expect(checkbox).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(checkbox).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(2);
  },
});

export const Checked = meta.story({
  args: { defaultChecked: true },
});

function OrderLines() {
  const lines = ['Pozycja 1: filtr oleju', 'Pozycja 2: klocki hamulcowe', 'Pozycja 3: świece'];
  const [selected, setSelected] = useState<string[]>([lines[0]]);
  const all = selected.length === lines.length;

  return (
    <Stack>
      <Checkbox
        label="Wszystkie pozycje"
        checked={all}
        indeterminate={selected.length > 0 && !all}
        onChange={() => setSelected(all ? [] : lines)}
      />
      <Stack sx={{ pl: 6 }}>
        {lines.map((line) => (
          <Checkbox
            key={line}
            label={line}
            checked={selected.includes(line)}
            onChange={(_, checked) =>
              setSelected(checked ? [...selected, line] : selected.filter((item) => item !== line))
            }
          />
        ))}
      </Stack>
    </Stack>
  );
}

export const Indeterminate = meta.story({
  render: () => <OrderLines />,
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole('checkbox', { name: 'Wszystkie pozycje' });
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    await expect(all).toBeChecked();
    await expect(canvas.getByRole('checkbox', { name: /Pozycja 3/ })).toBeChecked();
    await userEvent.click(canvas.getByRole('checkbox', { name: /Pozycja 3/ }));
    await expect(all).toBePartiallyChecked();
  },
});

export const HelperText = meta.story({
  args: { helperText: 'Dokument wydrukujemy w magazynie' },
});

export const Hover = meta.story({
  parameters: { pseudo: { hover: ['.MuiCheckbox-root'] } },
});

export const Focus = meta.story({
  // Keeps the ring after a click elsewhere; normally it shows only for the keyboard.
  args: { className: 'Mui-focusVisible' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('checkbox')).toHaveFocus();
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    label: 'Potwierdzam zgodność ilości z dokumentem',
    required: true,
    error: true,
    helperText: 'Zaznacz, aby zatwierdzić przyjęcie towaru',
  },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox');
    await expect(checkbox).toBeInvalid();
    await expect(checkbox).toHaveAccessibleDescription('Zaznacz, aby zatwierdzić przyjęcie towaru');
  },
});

export const Disabled = meta.story({
  render: (args) => (
    <Stack>
      <Checkbox {...args} disabled />
      <Checkbox {...args} label="Faktura elektroniczna" disabled defaultChecked />
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const checkbox of canvas.getAllByRole('checkbox')) await expect(checkbox).toBeDisabled();
  },
});
