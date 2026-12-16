import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import preview from '../../../.storybook/preview';
import { checkContrast, flattenTree, global, refName, semantic, semanticRefs } from '../../tokens';
import { DocsTable, Swatch, TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/Colors',
  parameters: { controls: { disable: true } },
});

function ColorSample({ name, value, size }: { name: string; value: string; size?: number }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Swatch value={value} size={size} />
      <Box>
        <TokenName>{name}</TokenName>
        <Typography variant="bodySm" color="textSecondary">
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

export const GlobalPalettes = meta.story({
  name: 'Global',
  render: () => (
    <Stack spacing={6}>
      {Object.entries(global.color).map(([scale, steps]) => (
        <Box key={scale}>
          <Typography variant="h4" component="h3" sx={{ mb: 2 }}>
            {scale}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gap: 4,
              gridTemplateColumns: (theme) =>
                `repeat(auto-fill, minmax(${theme.spacing(44)}, 1fr))`,
            }}
          >
            {Object.entries(steps).map(([step, value]) => (
              <ColorSample key={step} name={`${scale}.${step}`} value={value} size={12} />
            ))}
          </Box>
        </Box>
      ))}
    </Stack>
  ),
});

const refs = {
  light: new Map(flattenTree(semanticRefs.light)),
  dark: new Map(flattenTree(semanticRefs.dark)),
};
const values = {
  light: new Map(flattenTree(semantic.light.color)),
  dark: new Map(flattenTree(semantic.dark.color)),
};

const semanticSample = (mode: 'light' | 'dark', path: string) => (
  <ColorSample
    name={refName(refs[mode].get(path)!).replace('color.', '')}
    value={values[mode].get(path)!}
  />
);

export const SemanticLightDark = meta.story({
  name: 'Semantic: light i dark',
  render: () => (
    <DocsTable
      label="Tokeny semantyczne w trybie light i dark"
      columns={['Token', 'Light', 'Dark']}
      rows={[...refs.light.keys()].map((path) => ({
        key: path,
        cells: [
          <TokenName>color.{path}</TokenName>,
          semanticSample('light', path),
          semanticSample('dark', path),
        ],
      }))}
    />
  ),
});

function ActiveThemeSwatches() {
  const { tokens } = useTheme();
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 4,
        gridTemplateColumns: (theme) => `repeat(auto-fill, minmax(${theme.spacing(60)}, 1fr))`,
      }}
    >
      {flattenTree(tokens.color).map(([path, value]) => (
        <ColorSample key={path} name={path} value={value} />
      ))}
    </Box>
  );
}

export const ActiveTheme = meta.story({
  name: 'Semantic: motyw z toolbara',
  render: () => <ActiveThemeSwatches />,
});

const contrast = {
  light: checkContrast(semantic.light.color),
  dark: checkContrast(semantic.dark.color),
};

type Result = (typeof contrast.light)[number];

function ContrastValue({ result, mode }: { result: Result; mode: 'light' | 'dark' }) {
  // Rounded down, so 4.49 never shows as 4.5.
  const ratio = (Math.floor(result.ratio * 100) / 100).toFixed(2);
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Box
        aria-hidden
        sx={{
          p: 2,
          borderRadius: 1,
          border: 1,
          borderColor: 'divider',
          bgcolor: values[mode].get(result.background),
        }}
      >
        <Box
          sx={{
            width: (theme) => theme.spacing(6),
            height: (theme) => theme.spacing(2),
            bgcolor: values[mode].get(result.foreground),
          }}
        />
      </Box>
      <Typography sx={{ fontVariantNumeric: 'tabular-nums' }}>{ratio}:1</Typography>
      <Chip
        size="small"
        variant="outlined"
        color={result.pass ? 'success' : 'error'}
        label={result.pass ? 'AA' : 'Za niski'}
      />
    </Stack>
  );
}

export const Contrast = meta.story({
  name: 'Kontrast WCAG 2.2 AA',
  render: () => (
    <DocsTable
      label="Kontrast kluczowych par kolorów"
      columns={['Pierwszy plan', 'Tło', 'Minimum', 'Light', 'Dark']}
      rows={contrast.light.map((result, index) => ({
        key: `${result.foreground}/${result.background}`,
        cells: [
          <TokenName>{result.foreground}</TokenName>,
          <TokenName>{result.background}</TokenName>,
          `${result.min}:1`,
          <ContrastValue result={result} mode="light" />,
          <ContrastValue result={contrast.dark[index]} mode="dark" />,
        ],
      }))}
    />
  ),
});
