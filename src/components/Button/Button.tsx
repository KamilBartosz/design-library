import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button';

export type ButtonProps = MuiButtonProps;

/**
 * Design Library button. Thin wrapper over MUI `Button` with library defaults:
 * contained variant, no elevation.
 */
export function Button({ variant = 'contained', disableElevation = true, ...props }: ButtonProps) {
  return <MuiButton variant={variant} disableElevation={disableElevation} {...props} />;
}
