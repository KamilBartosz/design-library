import Stack from '@mui/material/Stack';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Alert } from '../../components/Alert';
import { Chip } from '../../components/Chip';
import { Select } from '../../components/Select';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatTime,
  useLocale,
  type Locale,
} from '../../i18n';
import { DocsTable, TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/Language',
  tags: ['new'],
  parameters: { controls: { disable: true } },
});

const date = new Date(2026, 11, 16, 23, 59);
const amount = 1234.56;

const formats: [name: string, format: (locale: Locale) => string][] = [
  ['formatDate', (locale) => formatDate(date, locale)],
  ['formatTime', (locale) => formatTime(date, locale)],
  ['formatNumber', (locale) => formatNumber(amount, locale)],
  ['formatCurrency', (locale) => formatCurrency(amount, locale)],
];

export const Formats = meta.story({
  name: 'Formaty',
  render: () => (
    <DocsTable
      label="Formaty dat i liczb"
      columns={['Funkcja', 'pl-PL', 'en-US']}
      rows={formats.map(([name, format]) => ({
        key: name,
        cells: [<TokenName>{name}</TokenName>, format('pl-PL'), format('en-US')],
      }))}
    />
  ),
  play: async ({ canvas }) => {
    // `\s` also matches the non-breaking spaces used by Intl.
    for (const text of [
      '16.12.2026',
      '12/16/2026',
      '23:59',
      /^11:59\sPM$/,
      /^1\s234,56$/,
      '1,234.56',
      /^1\s234,56\szł$/,
      '$1,234.56',
    ]) {
      await expect(canvas.getByText(text)).toBeInTheDocument();
    }
  },
});

function BuiltInTextsExample() {
  const locale = useLocale();
  return (
    <Stack spacing={4} sx={{ maxWidth: 480, alignItems: 'flex-start' }}>
      <Chip status="approved" />
      <Select label={locale === 'pl-PL' ? 'Magazyn' : 'Warehouse'} options={[]} fullWidth />
      <Alert severity="info" onClose={() => {}} sx={{ width: '100%' }}>
        {formatDate(date, locale)}, {formatCurrency(amount, locale, 'PLN')}
      </Alert>
    </Stack>
  );
}

export const BuiltInTexts = meta.story({
  name: 'Teksty wbudowane',
  render: () => <BuiltInTextsExample />,
});

export const English = meta.story({
  name: 'Teksty wbudowane (en-US)',
  globals: { locale: 'en-US' },
  render: () => <BuiltInTextsExample />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Approved')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible();
    await expect(canvas.getByText('12/16/2026, PLN', { exact: false })).toBeVisible();
  },
});
