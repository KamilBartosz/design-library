import { useState, type ReactNode } from 'react';
import Stack from '@mui/material/Stack';
import { expect, fn, screen, waitFor } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Button } from '../Button';
import { Select } from '../Select';
import { TextField } from '../TextField';
import { Dialog, type DialogProps } from './Dialog';

const meta = preview.meta({
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['new'],
  parameters: {
    ...ownProps(Dialog, [
      'open',
      'onClose',
      'title',
      'children',
      'actions',
      'maxWidth',
      'role',
    ]),
    ...figmaDesign('Dialog'),
  },
  args: { open: false, title: 'Zatwierdzić zamówienie?', onClose: fn() },
});

type ExampleProps = Omit<DialogProps, 'open' | 'actions'> & {
  trigger: string;
  actions: (close: () => void) => ReactNode;
};

/** The dialog starts closed, so it does not cover the Docs page. */
function Example({ trigger, actions, onClose, ...props }: ExampleProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        {trigger}
      </Button>
      <Dialog
        {...props}
        open={open}
        onClose={(event, reason) => {
          onClose?.(event, reason);
          close();
        }}
        actions={actions(close)}
      />
    </>
  );
}

const renderConfirmation = (args: Pick<DialogProps, 'title' | 'onClose'>) => (
  <Example
    trigger="Zatwierdź zamówienie"
    title={args.title}
    onClose={args.onClose}
    actions={(close) => (
      <>
        <Button variant="text" onClick={close}>
          Anuluj
        </Button>
        <Button onClick={close}>Zatwierdź zamówienie</Button>
      </>
    )}
  >
    Po zatwierdzeniu magazyn zacznie kompletację i nie zmienisz już pozycji.
  </Example>
);

export const Confirmation = meta.story({
  render: renderConfirmation,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Zatwierdź zamówienie' }));
    const dialog = await screen.findByRole('dialog', { name: 'Zatwierdzić zamówienie?' });
    await expect(dialog).toHaveAccessibleDescription(/magazyn zacznie kompletację/);
    await waitFor(() => expect(dialog).toBeVisible());
  },
});

export const EscapeReturnsFocus = meta.story({
  render: renderConfirmation,
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole('button', { name: 'Zatwierdź zamówienie' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onClose).toHaveBeenCalledTimes(1);
    await expect(trigger).toHaveFocus();
  },
});

function DeliveryForm({ id, onSubmit }: { id: string; onSubmit: () => void }) {
  return (
    <form
      id={id}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {/* Top padding: room for the label on the edge of the first field. */}
      <Stack spacing={4} sx={{ pt: 2 }}>
        <TextField label="Nazwa punktu" required fullWidth autoFocus />
        <Select
          label="Magazyn"
          fullWidth
          defaultValue="north"
          options={[
            { value: 'north', label: 'Magazyn Północ' },
            { value: 'south', label: 'Magazyn Południe' },
          ]}
        />
        <TextField label="Uwagi" fullWidth multiline minRows={2} />
      </Stack>
    </form>
  );
}

function FormExample() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        Dodaj punkt dostawy
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title="Nowy punkt dostawy"
        maxWidth="sm"
        actions={
          <>
            <Button variant="text" onClick={close}>
              Anuluj
            </Button>
            <Button type="submit" form="delivery-form">
              Dodaj punkt
            </Button>
          </>
        }
      >
        <DeliveryForm id="delivery-form" onSubmit={close} />
      </Dialog>
    </>
  );
}

export const Form = meta.story({
  render: () => <FormExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Dodaj punkt dostawy' }));
    await screen.findByRole('dialog', { name: 'Nowy punkt dostawy' });
    const name = screen.getByRole('textbox', { name: /Nazwa punktu/ });
    await waitFor(() => expect(name).toHaveFocus());
    await userEvent.type(name, 'Punkt 12');
    await expect(name).toHaveValue('Punkt 12');
  },
});

export const Destructive = meta.story({
  render: (args) => (
    <Example
      trigger="Usuń fakturę"
      title="Usunąć szkic faktury?"
      role="alertdialog"
      onClose={args.onClose}
      actions={(close) => (
        <>
          {/* Focus on the safe choice, so Enter does not delete by accident. */}
          <Button variant="text" onClick={close} autoFocus>
            Zachowaj szkic
          </Button>
          <Button color="error" onClick={close}>
            Usuń fakturę
          </Button>
        </>
      )}
    >
      Stracisz 12 pozycji. Tej operacji nie można cofnąć.
    </Example>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Usuń fakturę' }));
    await screen.findByRole('alertdialog', { name: 'Usunąć szkic faktury?' });
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Zachowaj szkic' })).toHaveFocus(),
    );
  },
});
