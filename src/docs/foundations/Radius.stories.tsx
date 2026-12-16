import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import preview from '../../../.storybook/preview';
import { global } from '../../tokens';
import { TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/Radius',
  parameters: { controls: { disable: true } },
});

export const Scale = meta.story({
  name: 'Skala',
  render: () => (
    <Stack direction="row" useFlexGap spacing={6} sx={{ flexWrap: 'wrap' }}>
      {Object.entries(global.radius).map(([name, value]) => (
        <Stack key={name} spacing={2}>
          <Box
            aria-hidden
            sx={{
              width: (theme) => theme.spacing(24),
              height: (theme) => theme.spacing(16),
              borderRadius: `${value}px`,
              border: 1,
              borderColor: 'text.secondary',
              bgcolor: 'background.default',
            }}
          />
          <TokenName>radius.{name}</TokenName>
          <Typography variant="bodySm" color="textSecondary">
            {value} px
          </Typography>
        </Stack>
      ))}
    </Stack>
  ),
});
