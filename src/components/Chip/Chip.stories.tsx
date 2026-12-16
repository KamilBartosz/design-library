import FilterListIcon from '@mui/icons-material/FilterList';
import Stack from '@mui/material/Stack';
import { expect, fn } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Chip } from './Chip';

const meta = preview.meta({
  title: 'Components/Chip',
  component: Chip,
  tags: ['new'],
  parameters: {
    ...ownProps(Chip, ['label', 'status', 'icon', 'onClick', 'onDelete', 'disabled']),
    ...figmaDesign('Chip'),
  },
  args: { label: 'Magazyn Północ' },
});

export const Default = meta.story({});

export const Status = meta.story({
  args: { label: undefined },
  render: () => (
    <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: 'wrap' }}>
      <Chip status="draft" />
      <Chip status="pending" />
      <Chip status="approved" />
      <Chip status="rejected" />
      <Chip status="archived" />
    </Stack>
  ),
});

export const StatusWithOwnText = meta.story({
  args: { status: 'approved', label: 'Faktura opłacona' },
});

export const Deletable = meta.story({
  args: { onDelete: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Magazyn Północ' })).toHaveFocus();
    await userEvent.keyboard('{Delete}');
    await expect(args.onDelete).toHaveBeenCalledTimes(1);
  },
});

export const Clickable = meta.story({
  args: { label: 'Filtr: pilne', icon: <FilterListIcon />, onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Filtr: pilne' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const Hover = meta.story({
  args: { label: 'Filtr: pilne', onClick: fn() },
  parameters: { pseudo: { hover: true } },
});

export const Focus = meta.story({
  // Keeps the ring after a click elsewhere; normally it shows only for the keyboard.
  args: { className: 'Mui-focusVisible', label: 'Filtr: pilne', onClick: fn() },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
  },
});

export const Disabled = meta.story({
  args: { disabled: true, onDelete: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toHaveAttribute('aria-disabled', 'true');
  },
});
