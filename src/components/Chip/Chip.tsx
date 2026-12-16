import { forwardRef, type ReactElement, type ReactNode } from 'react';
import MuiChip, { type ChipProps as MuiChipProps } from '@mui/material/Chip';
import { useMessages, type Messages } from '@/i18n';

export type DocumentStatus = keyof Messages['status'];

declare module '@mui/material/Chip' {
  // Styles of the status colors are in the theme.
  interface ChipPropsColorOverrides extends Record<DocumentStatus, true> {}
}

export interface ChipProps extends Omit<MuiChipProps, 'color' | 'variant' | 'size'> {
  /** Text. With `status` it is optional: the default name comes from the theme language. */
  label?: ReactNode;
  /** Document status: sets the colors and the default text. Do not combine with `onClick` or `onDelete`. */
  status?: DocumentStatus;
  /** Icon before the text. */
  icon?: ReactElement;
  /** Makes the chip clickable. */
  onClick?: MuiChipProps['onClick'];
  /** Shows the remove icon. Also called by the `Delete` and `Backspace` keys. */
  onDelete?: MuiChipProps['onDelete'];
  /** The chip is not available now. */
  disabled?: boolean;
}

/** Short label: document status, active filter or selected value. */
export const Chip = forwardRef<HTMLDivElement, ChipProps>(function Chip(
  { status, label, onDelete, disabled, ...props },
  ref,
) {
  const { status: statusNames } = useMessages();

  return (
    <MuiChip
      ref={ref}
      color={status ?? 'default'}
      label={label ?? (status && statusNames[status])}
      onDelete={onDelete}
      disabled={disabled}
      // MUI only dims the chip; screen readers need the state too.
      aria-disabled={disabled || undefined}
      aria-keyshortcuts={onDelete ? 'Delete' : undefined}
      {...props}
    />
  );
});
