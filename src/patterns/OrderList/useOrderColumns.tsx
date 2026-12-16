import { useMemo } from 'react';
import Link from '@mui/material/Link';
import type { GridColDef } from '@mui/x-data-grid';
import { Chip } from '@/components/Chip';
import { formatCurrency, formatDate, useLocale, useMessages } from '@/i18n';
import { warehouses, type Order } from './orders';

/** Columns of the sample order table. */
export function useOrderColumns(): GridColDef<Order>[] {
  const locale = useLocale();
  const { status: statusNames } = useMessages();

  return useMemo(
    () => [
      {
        field: 'id',
        headerName: 'Numer',
        width: 135,
        rowHeader: true,
        // `tabIndex` from the grid: only the active cell is in the Tab order.
        renderCell: ({ value, tabIndex }) => (
          <Link href={`#${value}`} tabIndex={tabIndex}>
            {value}
          </Link>
        ),
      },
      { field: 'contractor', headerName: 'Kontrahent', flex: 1, minWidth: 135 },
      {
        field: 'date',
        headerName: 'Data',
        type: 'date',
        width: 120,
        valueFormatter: (value: Date) => formatDate(value, locale),
      },
      {
        field: 'warehouse',
        headerName: 'Magazyn',
        flex: 1,
        minWidth: 180,
        valueGetter: (value: string) =>
          warehouses.find((warehouse) => warehouse.value === value)?.label,
      },
      {
        field: 'status',
        headerName: 'Status',
        width: 160,
        // Sorts by the visible name, not by the key.
        valueGetter: (_, row) => statusNames[row.status],
        renderCell: ({ row }) => <Chip status={row.status} />,
      },
      {
        field: 'value',
        headerName: 'Wartość',
        type: 'number',
        width: 150,
        valueFormatter: (value: number) => formatCurrency(value, locale, 'PLN'),
      },
    ],
    [locale, statusNames],
  );
}
