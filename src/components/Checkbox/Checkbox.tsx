import { forwardRef, useId, type ReactNode } from 'react';
import MuiCheckbox, { type CheckboxProps as MuiCheckboxProps } from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import { mergeSlotProps } from '@mui/material/utils';

export interface CheckboxProps extends Omit<MuiCheckboxProps, 'color' | 'size'> {
  /** Visible label. Without it (e.g. in a table row) pass `aria-label` in `slotProps.input`. */
  label?: ReactNode;
  /** Hint below the label, or the error message when `error` is set. */
  helperText?: ReactNode;
  /** Controlled state. */
  checked?: boolean;
  /** Part of the group is selected. Visual only: the parent decides about the state. */
  indeterminate?: boolean;
  /** Marks the choice as invalid. */
  error?: boolean;
  /** Adds an asterisk to the label and `required` to the input. */
  required?: boolean;
  /** The control is not available now. */
  disabled?: boolean;
}

/** Choice that takes effect after saving the form. */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { label, helperText, error = false, slotProps, ...props },
  ref,
) {
  const helperId = useId();

  const control = (
    <MuiCheckbox
      ref={ref}
      color={error ? 'error' : 'primary'}
      slotProps={{
        ...slotProps,
        input: mergeSlotProps(slotProps?.input, {
          'aria-invalid': error || undefined,
          'aria-describedby': helperText ? helperId : undefined,
        }),
      }}
      {...props}
    />
  );

  if (!label && !helperText) return control;

  return (
    <FormControl error={error} disabled={props.disabled}>
      {label ? <FormControlLabel control={control} label={label} /> : control}
      {helperText && <FormHelperText id={helperId}>{helperText}</FormHelperText>}
    </FormControl>
  );
});
