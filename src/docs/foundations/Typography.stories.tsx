import Stack from '@mui/material/Stack';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import preview from '../../../.storybook/preview';
import { global } from '../../tokens';
import { DocsTable, TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/Typography',
  parameters: { controls: { disable: true } },
});

type Name = keyof typeof global.typography;
type Variant = NonNullable<TypographyProps['variant']>;

/** Token → MUI variants that use it (the first one renders the sample) and a sample text. */
const styles: Record<Name, { variants: [Variant, ...Variant[]]; sample: string }> = {
  display: { variants: ['display'], sample: 'Zamówienia w toku' },
  h1: { variants: ['h1'], sample: 'Zamówienie ZK/2026/1204' },
  h2: { variants: ['h2'], sample: 'Pozycje zamówienia' },
  h3: { variants: ['h3'], sample: 'Dane dostawy' },
  h4: { variants: ['h4', 'h5', 'h6'], sample: 'Adres odbiorcy' },
  subtitle: { variants: ['subtitle1', 'subtitle2', 'button'], sample: 'Magazyn główny, strefa B' },
  'body-md': {
    variants: ['body1', 'body2'],
    sample: 'Źle wprowadzona ilość? Popraw ją przed zatwierdzeniem zamówienia.',
  },
  'body-sm': { variants: ['bodySm'], sample: 'Ostatnia zmiana: 16.12.2026, 14:05' },
  label: { variants: ['label', 'overline'], sample: 'Termin płatności' },
  caption: { variants: ['caption'], sample: 'Ceny netto, bez kosztów wysyłki' },
  code: { variants: ['code'], sample: 'ZK/2026/1204' },
};

export const Scale = meta.story({
  name: 'Skala',
  render: () => (
    <DocsTable
      label="Skala typograficzna"
      columns={['Token', 'Przykład', 'Rozmiar / interlinia', 'Waga', 'Wariant MUI']}
      rows={(Object.keys(styles) as Name[]).map((name) => {
        const { size, lineHeight, weight } = global.typography[name];
        const { variants, sample } = styles[name];
        return {
          key: name,
          cells: [
            <TokenName>{name}</TokenName>,
            <Typography variant={variants[0]} component="span">
              {sample}
            </Typography>,
            `${size} / ${lineHeight} px`,
            weight,
            <TokenName>{variants.join(', ')}</TokenName>,
          ],
        };
      })}
    />
  ),
});

export const TabularNumbers = meta.story({
  name: 'Liczby w tabelach',
  render: () => (
    <Stack spacing={1} sx={{ alignItems: 'flex-end', width: 'fit-content' }}>
      {['1 234,56 zł', '981,10 zł', '11 111,11 zł'].map((amount) => (
        <Typography key={amount} sx={{ fontVariantNumeric: 'tabular-nums' }}>
          {amount}
        </Typography>
      ))}
    </Stack>
  ),
});
