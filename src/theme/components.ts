import type { ThemeOptions } from '@mui/material/styles';
import { componentTokens, global, type DensityTokens, type SemanticColors } from '../tokens';

const { borderWidth, space, typography } = global;

/** Line height of text inside MUI inputs, in em. Fixed by MUI `InputBase`. */
const INPUT_LINE = 1.4375;
const INPUT_PADDING_X = space[3];
const ICON_SIZE = space[6];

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
