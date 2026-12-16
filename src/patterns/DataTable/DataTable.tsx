import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useForkRef } from '@mui/material/utils';
import {
  DataGrid,
  type DataGridProps,
  type GridColDef,
  type GridRowId,
  type GridRowSelectionModel,
  type GridValidRowModel,
} from '@mui/x-data-grid';
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { formatNumber, useLocale, useMessages } from '@/i18n';
import { EmptyState } from './EmptyState';

const DEFAULT_PAGE_SIZE = 25;
const SKELETON_ROWS = 10;
const gridSlots = { noRowsOverlay: () => null };

export interface DataTableProps<R extends GridValidRowModel = GridValidRowModel> extends Pick<
  DataGridProps<R>,
  | 'getRowId'
  | 'initialState'
  | 'sortModel'
  | 'onSortModelChange'
  | 'sortingMode'
  | 'paginationModel'
  | 'onPaginationModelChange'
  | 'paginationMode'
  | 'rowCount'
  | 'isRowSelectable'
> {
  /** Name of the table for screen readers, e.g. „Zamówienia”. */
  label: string;
  /** Rows to show, already filtered. Each needs an `id` (or `getRowId`). */
  rows: readonly R[];
  /** Columns of MUI Data Grid. Keep the array stable (`useMemo`). */
  columns: readonly GridColDef<R>[];
  /** Skeleton when there are no rows, a progress bar when there are. */
  loading?: boolean;
  /** Loading failed. `true` shows the default text, a node replaces the hint. */
  error?: ReactNode;
  /** Shows the „Ponów” button in the error message. */
  onRetry?: () => void;
  /** Filters are active: no rows means „no results”, not „no data”. */
  filtered?: boolean;
  /** Shows the „Wyczyść filtry” button when there are no results. */
  onClearFilters?: () => void;
  /** Title of the table without data. Default: from the theme language. */
  emptyTitle?: ReactNode;
  /** Why there is no data and what to do. */
  emptyDescription?: ReactNode;
  /** Action for the table without data, e.g. „Dodaj zamówienie”. */
  emptyAction?: ReactNode;
  /** Less important columns, hidden below the `sm` breakpoint. */
  mobileHiddenFields?: readonly string[];
  /** Ids of the selected rows. */
  selectedIds?: readonly GridRowId[];
  /** Turns on the checkboxes. Called with the ids of all selected rows. */
  onSelectionChange?: (ids: GridRowId[]) => void;
  /** Buttons shown when rows are selected. */
  bulkActions?: ReactNode;
}

const DataTableBase = forwardRef(function DataTable(
  {
    label,
    rows,
    columns,
    loading = false,
    error,
    onRetry,
    filtered = false,
    onClearFilters,
    emptyTitle,
    emptyDescription,
    emptyAction,
    mobileHiddenFields,
    selectedIds,
    onSelectionChange,
    bulkActions,
    initialState,
    ...props
  }: DataTableProps,
  ref: Ref<HTMLDivElement>,
) {
  const { table: texts, filters: filterTexts, retry } = useMessages();
  const locale = useLocale();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useForkRef(rootRef, ref);

  const selectable = Boolean(onSelectionChange);
  const selectedCount = selectedIds?.length ?? 0;
  const hasRows = rows.length > 0;

  const selectionModel = useMemo<GridRowSelectionModel>(
    () => ({ type: 'include', ids: new Set(selectedIds) }),
    [selectedIds],
  );
  const columnVisibilityModel = useMemo(
    () =>
      Object.fromEntries((isMobile ? (mobileHiddenFields ?? []) : []).map((field) => [field, false])),
    [isMobile, mobileHiddenFields],
  );

  // Buttons that disappear after a click would drop the keyboard user at the top of the page.
  const focusTable = () => rootRef.current?.focus({ preventScroll: true });

  const previousCount = useRef(selectedCount);
  useEffect(() => {
    const cleared = previousCount.current > 0 && selectedCount === 0;
    previousCount.current = selectedCount;
    if (cleared && document.activeElement === document.body) focusTable();
  }, [selectedCount]);

  const empty = filtered
    ? {
        heading: texts.noResults,
        description: texts.noResultsHint,
        action: onClearFilters && (
          <Button
            variant="outlined"
            onClick={() => {
              focusTable();
              onClearFilters();
            }}
          >
            {filterTexts.clear}
          </Button>
        ),
      }
    : {
        heading: emptyTitle ?? texts.noRows,
        description: emptyDescription,
        action: emptyAction,
      };

  const overlayHeight =
    loading && !hasRows
      ? `${SKELETON_ROWS * theme.tokens.density[theme.tokens.activeDensity]['table-row-height']}px`
      : theme.spacing(50);

  // With an error and no rows, an empty table would say „no data”, which is not true.
  const showGrid = !error || hasRows || loading;

  return (
    <Stack ref={handleRef} tabIndex={-1} role="group" aria-label={label} aria-busy={loading} spacing={2}>
      {error && (
        <Alert
          severity="error"
          title={texts.error}
          action={
            onRetry && (
              <Button
                size="small"
                variant="text"
                color="inherit"
                onClick={() => {
                  focusTable();
                  onRetry();
                }}
              >
                {retry}
              </Button>
            )
          }
        >
          {error === true ? texts.errorHint : error}
        </Alert>
      )}

      {selectable && showGrid && (
        // Always rendered, so the table does not jump when rows appear or get selected.
        <Stack
          direction="row"
          useFlexGap
          spacing={2}
          sx={{
            flexWrap: 'wrap',
            alignItems: 'center',
            minHeight: theme.tokens.density[theme.tokens.activeDensity]['control-height-sm'],
          }}
        >
          <Typography role="status" color={selectedCount > 0 ? 'textPrimary' : 'textSecondary'}>
            {selectedCount > 0
              ? texts.selected(formatNumber(selectedCount, locale))
              : hasRows && texts.selectHint}
          </Typography>
          {selectedCount > 0 && (
            <>
              {bulkActions}
              <Button size="small" variant="text" onClick={() => onSelectionChange?.([])}>
                {texts.clearSelection}
              </Button>
            </>
          )}
        </Stack>
      )}

      {showGrid && (
        <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
          <DataGrid
            {...props}
            aria-label={label}
            rows={rows}
            columns={columns}
            loading={loading}
            initialState={{
              ...initialState,
              pagination: {
                paginationModel: { pageSize: DEFAULT_PAGE_SIZE },
                ...initialState?.pagination,
              },
            }}
            columnVisibilityModel={columnVisibilityModel}
            rowSelection={selectable}
            checkboxSelection={selectable}
            rowSelectionModel={selectable ? selectionModel : undefined}
            onRowSelectionModelChange={(model) => onSelectionChange?.([...model.ids])}
            hideFooter={!hasRows}
            slots={gridSlots}
            sx={{ '--DataGrid-overlayHeight': overlayHeight }}
          />
          {!hasRows && !loading && <EmptyState {...empty} height={overlayHeight} />}
        </Box>
      )}
    </Stack>
  );
});

/** Table of documents or items: sorting, pages, selection and all data states. */
export const DataTable = DataTableBase as <R extends GridValidRowModel>(
  props: DataTableProps<R> & { ref?: Ref<HTMLDivElement> },
) => ReactElement;
