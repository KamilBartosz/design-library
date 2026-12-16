import { forwardRef, type ReactNode } from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import MuiTextField, { type OutlinedTextFieldProps } from '@mui/material/TextField';
import { mergeSlotProps } from '@mui/material/utils';

export interface TextFieldProps extends Omit<
  OutlinedTextFieldProps,
  'variant' | 'size' | 'margin' | 'color' | 'select' | 'children'
> {
  /** Visible label. Without it, pass `aria-label` in `slotProps.htmlInput`. */
  label?: ReactNode;
  /** Hint below the field, or the error message when `error` is set. */
  helperText?: ReactNode;
  /** Marks the value as invalid. Say how to fix it in `helperText`. */
  error?: boolean;
  /** Adds an asterisk to the label and `required` to the input. */
  required?: boolean;
  /** The field is not available now. */
  disabled?: boolean;
  /** The value is visible and can be copied, but not edited. */
  readOnly?: boolean;
  /** Icon or short text before the value. */
  startAdornment?: ReactNode;
  /** Icon or unit after the value, e.g. `kg`. */
  endAdornment?: ReactNode;
  /** Number value: aligned right, tabular digits, numeric keyboard on mobile. */
  numeric?: boolean;
  /** Multiple lines of text. Set the height with `rows` or `minRows`. */
  multiline?: boolean;
  /** Takes the full width of the container. */
  fullWidth?: boolean;
}

/** Text field. The height comes from the density of the theme. */
export const TextField = forwardRef<HTMLDivElement, TextFieldProps>(function TextField(
  { readOnly, startAdornment, endAdornment, numeric, slotProps, ...props },
  ref,
) {
  return (
    <MuiTextField
      ref={ref}
      variant="outlined"
      slotProps={{
        ...slotProps,
        input: mergeSlotProps(slotProps?.input, {
          readOnly,
          startAdornment: startAdornment && (
            <InputAdornment position="start">{startAdornment}</InputAdornment>
          ),
          endAdornment: endAdornment && (
            <InputAdornment position="end">{endAdornment}</InputAdornment>
          ),
          sx: numeric
            ? { '& input': { textAlign: 'right', fontVariantNumeric: 'tabular-nums' } }
            : undefined,
        }),
        htmlInput: mergeSlotProps(slotProps?.htmlInput, {
          inputMode: numeric ? 'decimal' : undefined,
        }),
      }}
      {...props}
    />
  );
});
