import { forwardRef, type ReactNode } from 'react';
import MenuItem from '@mui/material/MenuItem';
import MuiTextField, { type OutlinedTextFieldProps } from '@mui/material/TextField';
import { mergeSlotProps } from '@mui/material/utils';
import { useMessages } from '@/i18n';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<
  OutlinedTextFieldProps,
  | 'variant'
  | 'size'
  | 'margin'
  | 'color'
  | 'select'
  | 'children'
  | 'multiline'
  | 'rows'
  | 'minRows'
  | 'maxRows'
  | 'type'
  | 'placeholder'
> {
  /** Options to choose from. */
  options: SelectOption[];
  /** Visible label. */
  label?: ReactNode;
  /** Hint below the field, or the error message when `error` is set. */
  helperText?: ReactNode;
  /** Adds a first option with an empty value (`''`), e.g. „Wszystkie magazyny”. */
  emptyLabel?: string;
  /** Text shown when `options` is empty. Default: from the theme language. */
  noOptionsText?: string;
  /** Marks the value as invalid. Say how to fix it in `helperText`. */
  error?: boolean;
  /** Adds an asterisk to the label and `required` to the input. */
  required?: boolean;
  /** The field is not available now. */
  disabled?: boolean;
  /** The value is visible, but the list does not open. */
  readOnly?: boolean;
  /** Takes the full width of the container. */
  fullWidth?: boolean;
}

/** Choice of one option from a list. The height comes from the density of the theme. */
export const Select = forwardRef<HTMLDivElement, SelectProps>(function Select(
  { options, emptyLabel, noOptionsText, readOnly, slotProps, defaultValue, value, ...props },
  ref,
) {
  const { noOptions } = useMessages();
  const hasEmptyOption = emptyLabel !== undefined;

  return (
    <MuiTextField
      ref={ref}
      variant="outlined"
      select
      value={value}
      // MUI needs a defined value to treat the field as empty.
      defaultValue={value === undefined ? (defaultValue ?? '') : undefined}
      slotProps={{
        ...slotProps,
        input: mergeSlotProps(slotProps?.input, { readOnly }),
        inputLabel: mergeSlotProps(
          slotProps?.inputLabel,
          // The empty option is visible as text, so the label must not cover it.
          hasEmptyOption ? { shrink: true } : {},
        ),
        select: mergeSlotProps(slotProps?.select, { displayEmpty: hasEmptyOption }),
      }}
      {...props}
    >
      {hasEmptyOption && <MenuItem value="">{emptyLabel}</MenuItem>}
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </MenuItem>
      ))}
      {options.length === 0 && (
        <MenuItem disabled value="__no-options">
          {noOptionsText ?? noOptions}
        </MenuItem>
      )}
    </MuiTextField>
  );
});
