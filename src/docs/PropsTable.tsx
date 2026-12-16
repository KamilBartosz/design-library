import Box from '@mui/material/Box';
import { ArgTypes } from '@storybook/addon-docs/blocks';
import type { ComponentProps } from 'react';

/** Props table that scrolls on its own on narrow screens, also with the keyboard. */
export function PropsTable({ of }: Pick<ComponentProps<typeof ArgTypes>, 'of'>) {
  return (
    <Box tabIndex={0} role="region" aria-label="Propsy" sx={{ overflowX: 'auto' }}>
      <ArgTypes of={of} />
    </Box>
  );
}
