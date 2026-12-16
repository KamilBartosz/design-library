import Box from '@mui/material/Box';
import preview from '../../../.storybook/preview';
import { density, global } from '../../tokens';
import { DocsTable, TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/Spacing',
  parameters: { controls: { disable: true } },
});

export const Scale = meta.story({
  name: 'Skala',
  render: () => (
    <DocsTable
      label="Skala odstępów"
      columns={['Token', 'Wartość', 'Kod', 'Próbka']}
      rows={Object.entries(global.space).map(([name, value]) => ({
        key: name,
        cells: [
          <TokenName>space.{name}</TokenName>,
          `${value} px`,
          <TokenName>theme.spacing({name})</TokenName>,
          <Box aria-hidden sx={{ width: `${value}px`, py: 2, bgcolor: 'secondary.main' }} />,
        ],
      }))}
    />
  ),
});

export const Density = meta.story({
  name: 'Gęstość',
  render: () => (
    <DocsTable
      label="Tokeny gęstości"
      columns={['Token', 'Compact', 'Comfortable']}
      rows={(Object.keys(density.compact) as (keyof typeof density.compact)[]).map((name) => ({
        key: name,
        cells: [
          <TokenName>density.{name}</TokenName>,
          `${density.compact[name]} px`,
          `${density.comfortable[name]} px`,
        ],
      }))}
    />
  ),
});
