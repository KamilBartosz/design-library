import SaveIcon from '@mui/icons-material/Save';
import Stack from '@mui/material/Stack';
import preview from '../../../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs', 'new'],
  args: {
    children: 'Zapisz zamówienie',
    color: 'primary',
    size: 'medium',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['contained', 'outlined', 'text'] },
    color: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: (args) => (
    <Stack direction="row" spacing={2}>
      <Button {...args} variant="contained" />
      <Button {...args} variant="outlined" />
      <Button {...args} variant="text" />
    </Stack>
  ),
});

export const Accent = meta.story({
  args: { color: 'secondary', children: 'Dodaj pozycję' },
});

export const Sizes = meta.story({
  render: (args) => (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Button {...args} size="small" />
      <Button {...args} size="medium" />
      <Button {...args} size="large" />
    </Stack>
  ),
});

export const WithIcon = meta.story({
  args: { startIcon: <SaveIcon /> },
});

export const Disabled = meta.story({
  args: { disabled: true },
});

export const Loading = meta.story({
  args: { loading: true, loadingPosition: 'start', startIcon: <SaveIcon />, children: 'Zapisywanie…' },
});
