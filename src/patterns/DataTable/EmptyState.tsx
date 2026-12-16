import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export interface EmptyStateProps {
  heading: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  height: string | number;
}

/**
 * Content of a table without rows. Lies over the empty area of the grid, not inside it:
 * `role="grid"` must not contain buttons outside its cells.
 */
export function EmptyState({ heading, description, action, height }: EmptyStateProps) {
  return (
    <Stack
      spacing={1}
      sx={{
        position: 'absolute',
        insetInline: 0,
        bottom: 0,
        height,
        p: 4,
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <Typography variant="subtitle1" component="p">
        {heading}
      </Typography>
      {description && <Typography color="textSecondary">{description}</Typography>}
      {action && <Box sx={{ pt: 3 }}>{action}</Box>}
    </Stack>
  );
}
