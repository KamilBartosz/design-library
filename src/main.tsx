import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider } from '@mui/material/styles';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import { Button } from '@/components/Button';
import { lightTheme } from '@/theme';

// Local playground. Documentation lives in Storybook (npm run storybook).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <Stack spacing={2} sx={{ p: 4, alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1">
          Design Library
        </Typography>
        <Button>Zapisz zamówienie</Button>
      </Stack>
    </ThemeProvider>
  </StrictMode>,
);
