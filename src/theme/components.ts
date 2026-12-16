import type { ThemeOptions } from '@mui/material/styles';
import { componentTokens, global, type DensityTokens, type SemanticColors } from '../tokens';

const { borderWidth, space, typography } = global;

/** Line height of text inside MUI inputs, in em. Fixed by MUI `InputBase`. */
const INPUT_LINE = 1.4375;
const INPUT_PADDING_X = space[3];
const ICON_SIZE = space[6];
const CHECKBOX_SIZE = space[5];
/** Switch: the thumb moves inside the track with an equal gap on each side. */
const SWITCH = { width: 36, height: 20, thumb: 14, paddingX: space[2] };

const textSize = (name: 'body-sm' | 'label') => ({
  fontSize: `${typography[name].size / 16}rem`,
  lineHeight: typography[name].lineHeight / typography[name].size,
});

/** Centers content of height `content` in a control of height `height`. */
const center = (height: number, content: number) => (height - content) / 2;

/**
 * MUI component overrides. Everything the library components look like is here,
 * built from semantic colors and the active density.
 */
export function createComponents(
  color: SemanticColors,
  density: DensityTokens,
): ThemeOptions['components'] {
  const component = componentTokens(color);
  const fieldHeight = density['field-height'];
  const inputPaddingY = `calc((${fieldHeight}px - ${INPUT_LINE}em) / 2)`;
  const checkboxPadding = center(fieldHeight, CHECKBOX_SIZE);
  const switchGap = center(SWITCH.height, SWITCH.thumb);
  const labelScale = typography.label.size / typography['body-md'].size;

  return {
    MuiCssBaseline: {
      styleOverrides: {
        // Native elements outside MUI. Zero specificity: MUI components keep their own ring.
        ':where(:focus-visible)': {
          outline: `${borderWidth.focus}px solid ${color.border.focus}`,
          outlineOffset: borderWidth.focus,
        },
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: { display: 'h1', bodySm: 'p', label: 'span', code: 'code' },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          // MUI tints dark surfaces by elevation; here it is the `surface-raised` token.
          backgroundImage: 'none',
          variants: [
            {
              props: ({ ownerState }) =>
                ownerState.variant !== 'outlined' && ownerState.elevation !== 0,
              style: { backgroundColor: color.bg['surface-raised'] },
            },
          ],
        },
      },
    },
    MuiLink: {
      styleOverrides: { root: { color: color.text.link } },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          paddingBlock: 0,
          variants: [
            { props: { size: 'small' }, style: { minHeight: density['control-height-sm'] } },
            // Same height as fields, so they line up in one form row.
            { props: { size: 'medium' }, style: { minHeight: fieldHeight } },
            { props: { size: 'large' }, style: { minHeight: density['control-height-lg'] } },
            {
              props: ({ ownerState }) =>
                ownerState.color === 'secondary' && ownerState.variant !== 'contained',
              style: { color: component.button.accent.text },
            },
          ],
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          variants: [
            { props: { size: 'medium' }, style: { padding: center(fieldHeight, ICON_SIZE) } },
          ],
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-notchedOutline': { borderColor: color.border.strong },
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: color.border.focus,
          },
          '&.Mui-disabled': {
            backgroundColor: color.bg.subtle,
            '& .MuiOutlinedInput-notchedOutline': { borderColor: color.border.default },
          },
          // Read-only: plain text with a thin line, no box to type in.
          '&.MuiInputBase-readOnly': {
            '&:not(.Mui-focused) .MuiOutlinedInput-notchedOutline': {
              borderColor: 'transparent',
              borderBottomColor: color.border.default,
              borderRadius: 0,
            },
            '& .MuiSelect-select': { cursor: 'default' },
            '& .MuiSelect-icon': { display: 'none' },
          },
          variants: [
            {
              props: ({ ownerState }) => Boolean(ownerState.startAdornment),
              style: { paddingLeft: INPUT_PADDING_X },
            },
            {
              props: ({ ownerState }) => Boolean(ownerState.endAdornment),
              style: { '--_trailingPad': `${INPUT_PADDING_X}px` },
            },
            {
              props: ({ ownerState }) => Boolean(ownerState.multiline),
              style: { padding: `${inputPaddingY} ${INPUT_PADDING_X}px` },
            },
          ],
        },
        input: {
          padding: `${inputPaddingY} ${INPUT_PADDING_X}px`,
          variants: [
            { props: ({ ownerState }) => Boolean(ownerState.multiline), style: { padding: 0 } },
            {
              props: ({ ownerState }) => Boolean(ownerState.startAdornment),
              style: { paddingLeft: 0 },
            },
            {
              props: ({ ownerState }) => Boolean(ownerState.endAdornment),
              style: { paddingRight: 0 },
            },
          ],
        },
        // The legend cuts the gap for the label, so it needs the same text size.
        notchedOutline: { '& legend': { fontSize: `${labelScale}em` } },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: {
                transform: `translate(${INPUT_PADDING_X}px, ${inputPaddingY}) scale(1)`,
              },
            },
            {
              props: ({ ownerState }) =>
                ownerState.variant === 'outlined' && Boolean(ownerState.shrink),
              style: {
                transform: `translate(${INPUT_PADDING_X}px, calc(${INPUT_LINE * labelScale}em / -2)) scale(${labelScale})`,
              },
            },
          ],
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          ...textSize('body-sm'),
          variants: [
            {
              props: ({ ownerState }) => Boolean(ownerState.contained),
              style: { marginInline: INPUT_PADDING_X },
            },
          ],
          // Under a checkbox or switch: aligned with the label text.
          '.MuiFormControlLabel-root + &': {
            marginTop: 0,
            marginLeft: CHECKBOX_SIZE + checkboxPadding,
          },
          '.MuiFormControlLabel-root:has(.MuiSwitch-root) + &': {
            marginLeft: SWITCH.width + SWITCH.paddingX,
          },
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          // Aligns the box with the edge of the fields.
          marginLeft: -checkboxPadding,
          '&:has(.MuiSwitch-root)': { marginLeft: -SWITCH.paddingX },
        },
      },
    },
    MuiCheckbox: {
      // The focus ring is enough; the pulsing ripple covers the control color.
      defaultProps: { disableFocusRipple: true },
      styleOverrides: {
        root: {
          padding: checkboxPadding,
          '& .MuiSvgIcon-root': { fontSize: CHECKBOX_SIZE },
          variants: [
            {
              props: { color: 'error' },
              style: { '&:not(.Mui-disabled)': { color: color.feedback.error.icon } },
            },
          ],
        },
      },
    },
    MuiSwitch: {
      // The focus ring is enough; the pulsing ripple covers the control color.
      defaultProps: { disableFocusRipple: true },
      styleOverrides: {
        root: {
          width: SWITCH.width + 2 * SWITCH.paddingX,
          height: fieldHeight,
          padding: `${center(fieldHeight, SWITCH.height)}px ${SWITCH.paddingX}px`,
        },
        switchBase: {
          padding: `${center(fieldHeight, SWITCH.thumb)}px ${SWITCH.paddingX + switchGap}px`,
          color: color.bg.surface,
          '&:hover, &.Mui-checked:hover': { backgroundColor: 'transparent' },
          '& + .MuiSwitch-track': { backgroundColor: color.border.strong },
          '&.Mui-checked': {
            color: color.bg.surface,
            transform: `translateX(${SWITCH.width - SWITCH.height}px)`,
            // `accent.default` is below 3:1 on white.
            '& + .MuiSwitch-track': { backgroundColor: color.accent.strong },
          },
          '&.Mui-disabled, &.Mui-checked.Mui-disabled': {
            color: color.bg.surface,
            '& + .MuiSwitch-track': { backgroundColor: color.action.primary.disabled },
          },
        },
        thumb: { width: SWITCH.thumb, height: SWITCH.thumb, boxShadow: 'none' },
        track: { borderRadius: SWITCH.height / 2 },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          minHeight: fieldHeight,
          // MUI resets the height from `sm` up.
          [theme.breakpoints.up('sm')]: { minHeight: fieldHeight },
        }),
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { size: 'medium' },
              style: { height: density['table-row-height'], paddingBlock: space[1] },
            },
          ],
        },
      },
    },
  };
}
