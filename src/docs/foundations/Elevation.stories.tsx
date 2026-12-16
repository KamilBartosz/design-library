import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import preview from '../../../.storybook/preview';
import { TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/Elevation',
  parameters: { controls: { disable: true } },
});

/** Library level → MUI `elevation` values that use it. `mui` renders the sample. */
const levels = [
  { token: 0, mui: 0, range: '0', usage: 'Tło, tabele' },
  { token: 1, mui: 1, range: '1', usage: 'Karty' },
  { token: 2, mui: 2, range: '2–4', usage: 'Przyklejone nagłówki' },
  { token: 3, mui: 8, range: '5–8', usage: 'Menu, listy rozwijane' },
  { token: 4, mui: 24, range: '9–24', usage: 'Okna dialogowe' },
];

export const Levels = meta.story({
  name: 'Poziomy',
  render: () => (
    <Box
      sx={{
        bgcolor: 'background.default',
        p: 8,
        display: 'grid',
        gap: 8,
        gridTemplateColumns: (theme) => `repeat(auto-fill, minmax(${theme.spacing(44)}, 1fr))`,
      }}
    >
      {levels.map(({ token, mui, range, usage }) => (
        <Paper key={token} elevation={mui} sx={{ p: 4 }}>
          <TokenName>elevation.{token}</TokenName>
          <Typography>{usage}</Typography>
          <Typography variant="bodySm" color="textSecondary">
            MUI elevation: {range}
          </Typography>
        </Paper>
      ))}
    </Box>
  ),
});
