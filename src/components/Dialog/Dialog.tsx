import { forwardRef, useId, type ReactNode } from 'react';
import MuiDialog, { type DialogProps as MuiDialogProps } from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export interface DialogProps extends Omit<MuiDialogProps, 'title' | 'maxWidth'> {
  /** Shows the dialog. */
  open: boolean;
  /** Called after `Esc` or a click outside the dialog. */
  onClose?: MuiDialogProps['onClose'];
  /** Question or name of the task. */
  title: ReactNode;
  /** Content. A plain string is also read as the description of the dialog. */
  children?: ReactNode;
  /** Buttons: cancel first, the main action last. */
  actions?: ReactNode;
  /** Maximum width. */
  maxWidth?: 'xs' | 'sm' | 'md';
  /** `alertdialog` for destructive actions that need an immediate decision. */
  role?: 'dialog' | 'alertdialog';
}

/** Modal window for one decision or a short task. Full width on mobile. */
export const Dialog = forwardRef<HTMLDivElement, DialogProps>(function Dialog(
  { title, children, actions, maxWidth = 'xs', ...props },
  ref,
) {
  const id = useId();
  const isText = typeof children === 'string';

  return (
    <MuiDialog
      ref={ref}
      fullWidth
      maxWidth={maxWidth}
      aria-labelledby={`${id}-title`}
      aria-describedby={isText ? `${id}-text` : undefined}
      {...props}
    >
      <DialogTitle id={`${id}-title`}>{title}</DialogTitle>
      {children && (
        <DialogContent>
          {isText ? (
            <DialogContentText id={`${id}-text`}>{children}</DialogContentText>
          ) : (
            children
          )}
        </DialogContent>
      )}
      {actions && <DialogActions>{actions}</DialogActions>}
    </MuiDialog>
  );
});
