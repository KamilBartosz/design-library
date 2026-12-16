import { forwardRef, type ReactNode } from 'react';
import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button';

export interface ButtonProps extends MuiButtonProps {
  /** Verb + object, e.g. „Zapisz zamówienie”. */
  children?: ReactNode;
  /** `contained`: main action, `outlined`: secondary, `text`: least important. */
  variant?: 'contained' | 'outlined' | 'text';
  /** `primary`: default, `secondary`: neutral, less important, `accent`: brand color, `error`: destructive action. */
  color?: 'primary' | 'secondary' | 'accent' | 'error' | 'inherit';
  /** `medium` has the same height as fields. Heights come from the density of the theme. */
  size?: 'small' | 'medium' | 'large';
  /** Icon before the text. */
  startIcon?: ReactNode;
  /** Icon after the text. */
  endIcon?: ReactNode;
  /** The action is in progress: shows a spinner and blocks the next click. */
  loading?: boolean;
  /** The action is not available now. */
  disabled?: boolean;
  /** Takes the full width of the container. */
  fullWidth?: boolean;
  /** Renders a link with the look of a button. */
  href?: string;
}

/** Button that starts an action. For a router link pass the link in `component`. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'contained', disableElevation = true, ...props },
  ref,
) {
  return <MuiButton ref={ref} variant={variant} disableElevation={disableElevation} {...props} />;
}) as typeof MuiButton;
