import type { ComponentProps } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import Stack from '@mui/material/Stack';
import { expect, fn } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Button } from './Button';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['updated'],
  parameters: {
    ...ownProps(Button, [
      'children',
      'variant',
      'color',
      'size',
      'startIcon',
      'endIcon',
      'loading',
      'disabled',
      'fullWidth',
      'href',
      'onClick',
    ]),
    ...figmaDesign('Button'),
  },
  args: {
    children: 'Zapisz zamówienie',
    color: 'primary',
    size: 'medium',
    onClick: fn(),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['contained', 'outlined', 'text'] },
    color: { control: 'inline-radio', options: ['primary', 'secondary', 'accent', 'error'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Zapisz zamówienie' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

const renderVariants = (args: ComponentProps<typeof Button>) => (
  <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: 'wrap' }}>
    <Button {...args} variant="contained" />
    <Button {...args} variant="outlined">
      Zapisz szkic
    </Button>
    <Button {...args} variant="text">
      Anuluj
    </Button>
  </Stack>
);

export const Variants = meta.story({ render: renderVariants });

export const Secondary = meta.story({
  render: (args) => (
    <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: 'wrap' }}>
      <Button {...args} />
      <Button {...args} color="secondary">
        Zapisz szkic
      </Button>
    </Stack>
  ),
});

export const Accent = meta.story({
  args: { color: 'accent', children: 'Dodaj pozycję' },
});

export const Destructive = meta.story({
  args: { color: 'error', children: 'Usuń zamówienie', startIcon: <DeleteIcon /> },
  render: (args) => (
    <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: 'wrap' }}>
      <Button {...args} />
      <Button {...args} variant="outlined" />
    </Stack>
  ),
});

export const Sizes = meta.story({
  render: (args) => (
    <Stack direction="row" useFlexGap spacing={2} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
      <Button {...args} size="small" />
      <Button {...args} size="medium" />
      <Button {...args} size="large" />
    </Stack>
  ),
  play: async ({ canvas }) => {
    // WCAG 2.2, 2.5.8: at least 24 px, also in compact density.
    for (const button of canvas.getAllByRole('button')) {
      await expect(button.offsetHeight).toBeGreaterThanOrEqual(24);
    }
  },
});

export const WithIcon = meta.story({
  args: { startIcon: <SaveIcon /> },
});

export const AsLink = meta.story({
  args: { href: '#zamowienia', variant: 'outlined', children: 'Przejdź do zamówień' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Przejdź do zamówień' })).toBeVisible();
  },
});

export const Hover = meta.story({
  parameters: { pseudo: { hover: true } },
  render: renderVariants,
});

export const Focus = meta.story({
  // Keeps the ring after a click elsewhere; normally it shows only for the keyboard.
  args: { className: 'Mui-focusVisible' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
});

export const Loading = meta.story({
  args: {
    loading: true,
    loadingPosition: 'start',
    startIcon: <SaveIcon />,
    children: 'Zapisywanie…',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
    await expect(canvas.getByRole('progressbar')).toBeVisible();
  },
});
