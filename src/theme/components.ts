import type { ThemeOptions } from '@mui/material/styles';
import { componentTokens, global, type DensityTokens, type SemanticColors } from '../tokens';

const { borderWidth, radius, space, typography } = global;

/** Line height of text inside MUI inputs, in em. Fixed by MUI `InputBase`. */
const INPUT_LINE = 1.4375;
const INPUT_PADDING_X = space[3];
/** Equal space on both sides of the label in the gap of the field outline. */
const NOTCH_PADDING = space[1];
const notchOffset = (outlineWidth: number) => INPUT_PADDING_X - NOTCH_PADDING - outlineWidth;
const ICON_SIZE = space[6];
const CHECKBOX_SIZE = space[5];
/** Switch: the thumb moves inside the track with an equal gap on each side. */
const SWITCH = { width: 36, height: 20, thumb: 14, paddingX: space[2] };

const textSize = (name: 'body-sm' | 'label') => ({
  fontSize: `${typography[name].size / 16}rem`,
  lineHeight: typography[name].lineHeight / typography[name].size,
});

const statusNames = ['draft', 'pending', 'approved', 'rejected', 'archived'] as const;
const feedbackNames = ['success', 'warning', 'error', 'info'] as const;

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
  const chipHeight = density['chip-height'];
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
      // The ripple lowers the contrast of the text; the focus ring is enough.
      defaultProps: { disableFocusRipple: true },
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
                ownerState.color === 'accent' && ownerState.variant !== 'contained',
              style: { color: component.button.accent.text },
            },
            {
              props: { color: 'secondary', variant: 'contained' },
              style: {
                color: component.button.secondary.text,
                '&:not(.Mui-disabled)': { backgroundColor: component.button.secondary.bg },
                '&:not(.Mui-disabled):hover': {
                  backgroundColor: component.button.secondary.hover,
                },
              },
            },
          ],
        },
      },
    },
    MuiIconButton: {
      defaultProps: { disableFocusRipple: true },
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
          // The thicker outline must not move the gap.
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            paddingInline: notchOffset(borderWidth.focus),
          },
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
            // Focus stays visible (WCAG 2.4.7), but neutral: the orange box means "you can type".
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: 'transparent',
              borderBottomColor: color.text.primary,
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
        notchedOutline: {
          paddingInline: notchOffset(borderWidth.default),
          '& legend': { fontSize: `${labelScale}em` },
          '& legend > span': { paddingInline: NOTCH_PADDING },
        },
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

    MuiChip: {
      styleOverrides: {
        root: {
          ...textSize('label'),
          height: chipHeight,
          border: `${borderWidth.default}px solid transparent`,
          '& .MuiChip-label': { paddingInline: space[2] },
          '& .MuiChip-icon': { fontSize: space[4], marginLeft: space[2], marginRight: -space[1] },
          // 16px icon + padding = 24px target (WCAG 2.5.8).
          '& .MuiChip-deleteIcon': {
            fontSize: space[4],
            padding: space[1],
            boxSizing: 'content-box',
            margin: `0 0 0 ${-space[2]}px`,
            color: color.text.secondary,
            '&:hover': { color: color.text.primary },
          },
          variants: [
            {
              props: { color: 'default' },
              style: {
                color: color.action.neutral.on,
                backgroundColor: color.action.neutral.default,
                borderColor: color.border.default,
                '& .MuiChip-icon': { color: color.text.secondary },
                '&.MuiChip-clickable:hover': { backgroundColor: color.action.neutral.hover },
                '&.MuiChip-clickable:active': {
                  backgroundColor: color.action.neutral.pressed,
                  boxShadow: 'none',
                },
              },
            },
            ...statusNames.map((status) => ({
              props: { color: status },
              style: {
                color: color.status[status].text,
                backgroundColor: color.status[status].bg,
                borderColor: color.status[status].border,
                '& .MuiChip-icon': { color: 'inherit' },
              },
            })),
          ],
        },
      },
    },

    MuiAlert: {
      styleOverrides: {
        root: {
          padding: `${space[1]}px ${space[4]}px`,
          variants: feedbackNames.map((severity) => ({
            props: { colorSeverity: severity, variant: 'standard' as const },
            style: {
              color: color.feedback[severity].text,
              backgroundColor: color.feedback[severity].bg,
              border: `${borderWidth.default}px solid ${color.feedback[severity].border}`,
              '& .MuiAlert-icon': { color: color.feedback[severity].icon },
            },
          })),
        },
        icon: { opacity: 1, fontSize: space[5], padding: `${space[2]}px 0` },
        // `visible`: MUI makes the message a scroll area that the keyboard cannot reach.
        message: { padding: `${space[2]}px 0`, overflow: 'visible', overflowWrap: 'anywhere' },
        action: { alignItems: 'flex-start', gap: space[1], paddingTop: space[0] },
      },
    },
    MuiAlertTitle: {
      styleOverrides: { root: { marginTop: 0, marginBottom: 0 } },
    },

    MuiDialog: {
      styleOverrides: {
        container: ({ theme }) => ({
          [theme.breakpoints.down('sm')]: { alignItems: 'flex-end' },
        }),
        paper: ({ theme }) => ({
          borderRadius: radius.lg,
          // Mobile: full width at the bottom of the screen, within reach of the thumb.
          [theme.breakpoints.down('sm')]: {
            width: '100%',
            maxWidth: '100%',
            margin: 0,
            maxHeight: `calc(100% - ${space[8]}px)`,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          },
        }),
      },
    },
    MuiDialogTitle: {
      styleOverrides: { root: { padding: `${space[6]}px ${space[6]}px ${space[2]}px` } },
    },
    MuiDialogContent: {
      styleOverrides: { root: { padding: `0 ${space[6]}px ${space[2]}px` } },
    },
    MuiDialogActions: {
      defaultProps: { disableSpacing: true },
      styleOverrides: {
        root: ({ theme }) => ({
          padding: `${space[4]}px ${space[6]}px ${space[6]}px`,
          gap: space[2],
          [theme.breakpoints.down('sm')]: { flexDirection: 'column-reverse', alignItems: 'stretch' },
        }),
      },
    },

    MuiDataGrid: {
      defaultProps: {
        // The grid has its own density scale; row heights come from the tokens instead.
        rowHeight: density['table-row-height'],
        columnHeaderHeight: density['table-row-height'],
        pageSizeOptions: [10, 25, 50, 100],
        // Community filters by one condition only: filtering is in `FilterBar`.
        disableColumnFilter: true,
        disableColumnMenu: true,
        disableColumnSelector: true,
        disableDensitySelector: true,
        // Cells have links, so only the checkbox selects a row.
        disableRowSelectionOnClick: true,
        disableRowSelectionExcludeModel: true,
        hideFooterSelectedRowCount: true,
        slotProps: {
          loadingOverlay: {
            variant: 'linear-progress',
            noRowsVariant: 'skeleton',
            // Not a valid child of `role="grid"`; `DataTable` sets `aria-busy` instead.
            'aria-hidden': true,
          },
        },
      },
      styleOverrides: {
        root: {
          '--DataGrid-rowBorderColor': color.border.default,
          borderColor: color.border.default,
          borderRadius: radius.md,
          '& .MuiDataGrid-columnHeader, & .MuiDataGrid-cell': { paddingInline: space[3] },
          '& .MuiDataGrid-columnHeaderCheckbox, & .MuiDataGrid-cellCheckbox': { padding: 0 },
          '& .MuiDataGrid-columnHeaderTitle': { ...textSize('label'), fontWeight: typography.label.weight },
          '& .MuiDataGrid-cell--textRight': { fontVariantNumeric: 'tabular-nums' },
          // Neutral: the brand color must not mark a selected row.
          '& .MuiDataGrid-row.Mui-selected': { backgroundColor: color.bg.subtle },
          '@media (hover: hover)': {
            '& .MuiDataGrid-row:hover': { backgroundColor: color.action.secondary.hover },
            '& .MuiDataGrid-row.Mui-selected:hover': { backgroundColor: color.bg.subtle },
          },
          // The ring is drawn inside, because the cell clips its content. Elements inside the
          // cell (link, checkbox) have their own ring.
          '& .MuiDataGrid-columnHeader:focus-within, & .MuiDataGrid-cell:focus-within': {
            outline: 'none',
          },
          '& .MuiDataGrid-columnHeader:focus-visible, & .MuiDataGrid-cell:focus-visible': {
            outline: `${borderWidth.focus}px solid ${color.border.focus}`,
            outlineOffset: -borderWidth.focus,
          },
          '& .MuiDataGrid-columnSeparator': { color: color.border.default },
          '& .MuiDataGrid-footerContainer': { borderColor: color.border.default },
        },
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
