import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import preview from '../../../.storybook/preview';
import { Button } from '../../components/Button';
import { DocsTable, Swatch, TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/MUI',
  parameters: { controls: { disable: true } },
});

/** Semantic token → MUI palette key. */
const colorMapping: [token: string, muiKey: string][] = [
  ['action.primary.default', 'primary.main'],
  ['action.primary.hover', 'primary.dark'],
  ['action.primary.pressed', 'primary.light'],
  ['action.primary.on', 'primary.contrastText'],
  ['text.secondary', 'secondary.main'],
  ['text.primary', 'secondary.dark'],
  ['border.strong', 'secondary.light'],
  ['text.inverse', 'secondary.contrastText'],
  ['accent.default', 'accent.main'],
  ['accent.hover', 'accent.dark'],
  ['accent.pressed', 'accent.light'],
  ['accent.on', 'accent.contrastText'],
  ...['error', 'warning', 'info', 'success'].flatMap((name): [string, string][] => [
    [`feedback.${name}.icon`, `${name}.main`],
    [`feedback.${name}.text`, `${name}.dark`],
    [`feedback.${name}.border`, `${name}.light`],
  ]),
  ['text.primary', 'text.primary'],
  ['text.secondary', 'text.secondary'],
  ['text.disabled', 'text.disabled'],
  ['bg.canvas', 'background.default'],
  ['bg.surface', 'background.paper'],
  ['border.default', 'divider'],
  ['action.neutral.hover', 'action.hover'],
  ['action.neutral.pressed', 'action.selected'],
  ['action.primary.disabled', 'action.disabledBackground'],
];

const read = (source: object, path: string) =>
  path
    .split('.')
    .reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], source) as string;

function ColorMappingTable() {
  const { palette, tokens } = useTheme();
  return (
    <DocsTable
      label="Mapowanie kolorów na motyw MUI"
      columns={['Token', 'Klucz motywu MUI', 'Wartość']}
      rows={colorMapping.map(([token, muiKey]) => {
        const value = read(palette, muiKey);
        // Keeps this page in sync with `src/theme/theme.ts`.
        if (value !== read(tokens.color, token)) {
          throw new Error(`Outdated mapping: color.${token} → palette.${muiKey}`);
        }
        return {
          key: muiKey,
          cells: [
            <TokenName>color.{token}</TokenName>,
            <TokenName>palette.{muiKey}</TokenName>,
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Swatch value={value} size={5} />
              <span>{value}</span>
            </Stack>,
          ],
        };
      })}
    />
  );
}

export const ColorMapping = meta.story({
  name: 'Kolory',
  render: () => <ColorMappingTable />,
});

export const OtherMapping = meta.story({
  name: 'Pozostałe tokeny',
  render: () => (
    <DocsTable
      label="Mapowanie pozostałych tokenów na motyw MUI"
      columns={['Token', 'Klucz motywu MUI', 'Uwagi']}
      rows={[
        ['space.*', 'theme.spacing(n)', 'Baza 4 px, n = numer tokenu'],
        ['radius.sm', 'shape.borderRadius', 'Pozostałe w theme.tokens.radius'],
        ['elevation.0–4', 'shadows[0–24]', '25 poziomów MUI sprowadzone do 5'],
        ['motion.duration.*', 'transitions.duration', 'Z obsługą prefers-reduced-motion'],
        ['color.border.focus', 'focusVisible.outlineColor', '2 px, globalnie'],
        ['color.text.link', 'components.MuiLink', 'Kolor linku'],
        ['typography.*', 'typography.*', 'Warianty na stronie Typography'],
        ['color.status.*, density.*', 'theme.tokens', 'Bez odpowiednika w MUI'],
      ].map(([token, key, note]) => ({
        key: token,
        cells: [<TokenName>{token}</TokenName>, <TokenName>{key}</TokenName>, note],
      }))}
    />
  ),
});

export const Usage = meta.story({
  name: 'Przykład użycia',
  render: () => (
    <Box
      sx={{ p: 4, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.default' }}
    >
      <Typography variant="h4" component="h3">
        Zamówienie ZK/2026/1204
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 4 }}>
        Czeka na zatwierdzenie
      </Typography>
      <Button>Zatwierdź zamówienie</Button>
    </Box>
  ),
});
