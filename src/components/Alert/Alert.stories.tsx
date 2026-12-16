import Stack from '@mui/material/Stack';
import { expect, fn } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Button } from '../Button';
import { Alert } from './Alert';

const meta = preview.meta({
  title: 'Components/Alert',
  component: Alert,
  tags: ['new'],
  parameters: {
    ...ownProps(Alert, [
      'severity',
      'title',
      'children',
      'action',
      'onClose',
      'closeText',
      'role',
      'icon',
    ]),
    ...figmaDesign('Alert'),
  },
  args: {
    severity: 'info',
    title: 'Trwa inwentaryzacja',
    children: 'Stany magazynowe zaktualizujemy po jej zakończeniu.',
  },
  argTypes: {
    severity: { control: 'inline-radio', options: ['success', 'warning', 'error', 'info'] },
  },
});

export const Default = meta.story({});

export const Severities = meta.story({
  render: () => (
    <Stack spacing={4}>
      <Alert severity="success" title="Zamówienie zapisane">
        Wysłaliśmy je do magazynu.
      </Alert>
      <Alert severity="info" title="Trwa inwentaryzacja">
        Stany magazynowe zaktualizujemy po jej zakończeniu.
      </Alert>
      <Alert severity="warning" title="Niski stan magazynowy">
        Zostało 5 sztuk. Zamów towar do piątku.
      </Alert>
      <Alert severity="error" title="Nie udało się zapisać faktury">
        Brakuje numeru NIP. Uzupełnij go i zapisz ponownie.
      </Alert>
    </Stack>
  ),
});

export const WithoutTitle = meta.story({
  args: { severity: 'success', title: undefined, children: 'Zamówienie zapisane.' },
});

export const WithAction = meta.story({
  args: {
    severity: 'error',
    title: 'Brak połączenia z magazynem',
    children: 'Zmiany nie zostały zapisane.',
    action: (
      <Button size="small" variant="text" color="inherit">
        Ponów
      </Button>
    ),
    onClose: fn(),
  },
});

export const Closable = meta.story({
  args: { onClose: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
});
