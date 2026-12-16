import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import type { GridPaginationModel, GridRowId } from '@mui/x-data-grid';
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { useMessages } from '@/i18n';
import { DataTable } from '@/patterns/DataTable';
import { FilterBar } from '@/patterns/FilterBar';
import { PageHeader } from '@/patterns/PageHeader';
import { filterOrders, noFilters, warehouses, type Order, type OrderFilters } from './orders';
import { useOrderColumns } from './useOrderColumns';

export interface OrderListProps {
  /** Orders before filtering. */
  initialOrders: Order[];
  initialFilters?: OrderFilters;
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
}

const statusOrder = ['draft', 'pending', 'approved', 'rejected', 'archived'] as const;
const mobileHiddenFields = ['date', 'warehouse'];

/** Sample view. It plays the role of the app: keeps the filters, the page and the selection. */
export function OrderList({
  initialOrders,
  initialFilters = noFilters,
  loading = false,
  error = false,
  onRetry,
}: OrderListProps) {
  const { status: statusNames } = useMessages();
  const columns = useOrderColumns();
  const [orders, setOrders] = useState(initialOrders);
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState<GridPaginationModel>({ page: 0, pageSize: 10 });
  const [selectedIds, setSelectedIds] = useState<GridRowId[]>([]);
  const [archivedCount, setArchivedCount] = useState(0);

  const rows = useMemo(() => filterOrders(orders, filters), [orders, filters]);
  const filtered = Boolean(filters.search.trim() || filters.status || filters.warehouse);

  // New results start from the first page.
  const changeFilters = (next: OrderFilters) => {
    setFilters(next);
    setPage((current) => ({ ...current, page: 0 }));
  };

  const archiveSelected = () => {
    const ids = new Set(selectedIds);
    setOrders((current) =>
      current.map((order) => (ids.has(order.id) ? { ...order, status: 'archived' } : order)),
    );
    setArchivedCount(ids.size);
    setSelectedIds([]);
  };

  return (
    <Box
      component="main"
      sx={{ bgcolor: 'background.default', minHeight: '100vh', p: { xs: 4, sm: 6 } }}
    >
      <Stack spacing={6}>
        <PageHeader
          title="Zamówienia"
          breadcrumbs={[
            { label: 'Start', href: '#start' },
            { label: 'Sprzedaż', href: '#sprzedaz' },
            { label: 'Zamówienia' },
          ]}
          description="Zamówienia kontrahentów ze wszystkich magazynów."
          primaryAction={<Button>Dodaj zamówienie</Button>}
          secondaryActions={<Button variant="outlined">Importuj zamówienia</Button>}
        />

        {archivedCount > 0 && (
          <Alert severity="success" onClose={() => setArchivedCount(0)}>
            Zarchiwizowane zamówienia: {archivedCount}
          </Alert>
        )}

        <Stack spacing={2}>
          <FilterBar
            searchLabel="Numer lub kontrahent"
            search={filters.search}
            onSearchChange={(search) => changeFilters({ ...filters, search })}
            filters={[
              {
                name: 'status',
                label: 'Status',
                value: filters.status,
                emptyLabel: 'Wszystkie statusy',
                options: statusOrder.map((value) => ({ value, label: statusNames[value] })),
              },
              {
                name: 'warehouse',
                label: 'Magazyn',
                value: filters.warehouse,
                emptyLabel: 'Wszystkie magazyny',
                options: warehouses,
              },
            ]}
            onFilterChange={(name, value) => changeFilters({ ...filters, [name]: value })}
            onClear={() => changeFilters(noFilters)}
            resultCount={loading || error ? undefined : rows.length}
          />
          <DataTable
            label="Zamówienia"
            rows={rows}
            columns={columns}
            loading={loading}
            error={error}
            onRetry={onRetry}
            filtered={filtered}
            onClearFilters={() => changeFilters(noFilters)}
            emptyTitle="Nie ma jeszcze zamówień"
            emptyDescription="Dodaj pierwsze zamówienie albo zaimportuj je z pliku."
            mobileHiddenFields={mobileHiddenFields}
            paginationModel={page}
            onPaginationModelChange={setPage}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
            bulkActions={
              <Button size="small" variant="outlined" onClick={archiveSelected}>
                Archiwizuj zamówienia
              </Button>
            }
          />
        </Stack>
      </Stack>
    </Box>
  );
}
