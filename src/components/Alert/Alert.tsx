import { forwardRef, type ReactNode } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import MuiAlert, { type AlertProps as MuiAlertProps } from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import IconButton from '@mui/material/IconButton';
import { useMessages } from '@/i18n';

export interface AlertProps extends Omit<MuiAlertProps, 'variant' | 'color' | 'title'> {
  /** Type of the message: sets the colors and the icon. */
  severity?: 'success' | 'warning' | 'error' | 'info';
  /** What happened, in one short sentence. */
  title?: ReactNode;
  /** Details and what to do next. */
  children?: ReactNode;
  /** One action, e.g. `<Button size="small" variant="text" color="inherit">`. */
  action?: ReactNode;
  /** Shows the close button. */
  onClose?: MuiAlertProps['onClose'];
  /** Name of the close button for screen readers. Default: from the theme language. */
  closeText?: string;
  /** `alert` interrupts the screen reader, `status` waits. Default: `alert` for errors and warnings. */
  role?: 'alert' | 'status';
}

/** Message about the state of the page or the result of an action. */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { severity = 'info', title, children, action, onClose, closeText, role, ...props },
  ref,
) {
  const { close } = useMessages();
  const isUrgent = severity === 'error' || severity === 'warning';

  return (
    <MuiAlert
      ref={ref}
      severity={severity}
      role={role ?? (isUrgent ? 'alert' : 'status')}
      // MUI hides its close button when `action` is set; here both can be used.
      action={
        (action || onClose) && (
          <>
            {action}
            {onClose && (
              <IconButton
                size="small"
                color="inherit"
                aria-label={closeText ?? close}
                onClick={onClose}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            )}
          </>
        )
      }
      {...props}
    >
      {title && <AlertTitle>{title}</AlertTitle>}
      {children}
    </MuiAlert>
  );
});
