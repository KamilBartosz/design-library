import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

export function TokenName({ children }: { children: ReactNode }) {
  return (
    <Typography variant="code" sx={{ whiteSpace: 'nowrap' }}>
      {children}
    </Typography>
  );
}

/** Color sample. Decorative: the name and value are always written next to it. */
export function Swatch({ value, size = 8 }: { value: string; size?: number }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: (theme) => theme.spacing(size),
        height: (theme) => theme.spacing(size),
        flexShrink: 0,
        borderRadius: 1,
        border: 1,
        borderColor: 'divider',
        bgcolor: value,
      }}
    />
  );
}

interface DocsTableProps {
  label: string;
  columns: string[];
  rows: { key: string; cells: ReactNode[] }[];
}

export function DocsTable({ label, columns, rows }: DocsTableProps) {
  return (
    // Focusable, so the table can be scrolled with the keyboard on narrow screens.
    <TableContainer tabIndex={0} role="region" aria-label={label}>
      <Table size="small" aria-label={label}>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column}>{column}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(({ key, cells }) => (
            <TableRow key={key}>
              {cells.map((cell, index) => (
                <TableCell key={columns[index]}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
