import { forwardRef, useId, type ReactNode } from 'react';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import MuiSwitch, { type SwitchProps as MuiSwitchProps } from '@mui/material/Switch';
import { mergeSlotProps } from '@mui/material/utils';

export interface SwitchProps extends Omit<MuiSwitchProps, 'color' | 'size'> {
  /** Visible label. Without it pass `aria-label` in `slotProps.input`. */
  label?: ReactNode;
  /** Hint below the label. */
  helperText?: ReactNode;
  /** Controlled state. */
  checked?: boolean;
  /** The control is not available now. */
  disabled?: boolean;
}

/** On/off setting that works immediately, without saving. */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, helperText, slotProps, ...props },
  ref,
) {
  const helperId = useId();

  const control = (
    <MuiSwitch
      ref={ref}
      slotProps={{
        ...slotProps,
        input: mergeSlotProps(slotProps?.input, {
          'aria-describedby': helperText ? helperId : undefined,
        }),
      }}
      {...props}
    />
  );

  if (!label && !helperText) return control;

  return (
    <FormControl disabled={props.disabled}>
      {label ? <FormControlLabel control={control} label={label} /> : control}
      {helperText && <FormHelperText id={helperId}>{helperText}</FormHelperText>}
    </FormControl>
  );
});
