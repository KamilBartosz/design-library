import Stack from '@mui/material/Stack';
import { expect, fn } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Switch } from './Switch';

const meta = preview.meta({
  title: 'Components/Switch',
  component: Switch,
  tags: ['new'],
  parameters: {
    ...ownProps(Switch, [
      'label',
      'checked',
      'defaultChecked',
      'onChange',
      'helperText',
      'disabled',
      'slotProps',
    ]),
    ...figmaDesign('Switch'),
  },
  args: { label: 'Powiadomienia o nowych zamówieniach', onChange: fn() },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const control = canvas.getByRole('switch', { name: 'Powiadomienia o nowych zamówieniach' });
    await userEvent.click(control);
    await expect(control).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(control).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(2);
  },
});

export const On = meta.story({
  args: { defaultChecked: true },
});

export const HelperText = meta.story({
  args: { defaultChecked: true, helperText: 'Wysyłamy je najwyżej raz na godzinę' },
});

export const Hover = meta.story({
  parameters: { pseudo: { hover: ['.MuiSwitch-switchBase'] } },
});

export const Focus = meta.story({
  // Keeps the ring after a click elsewhere; normally it shows only for the keyboard.
  args: { slotProps: { switchBase: { className: 'Mui-focusVisible' } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('switch')).toHaveFocus();
  },
});

export const Disabled = meta.story({
  render: (args) => (
    <Stack>
      <Switch {...args} disabled />
      <Switch {...args} label="Automatyczna rezerwacja towaru" disabled defaultChecked />
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const control of canvas.getAllByRole('switch')) await expect(control).toBeDisabled();
  },
});
