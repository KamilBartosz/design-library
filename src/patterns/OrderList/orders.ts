import type { DocumentStatus } from '@/components/Chip';

/** Made-up sample data for the stories. Calculated from the index, so it is always the same. */
export interface Order {
  id: string;
  contractor: string;
  date: Date;
  warehouse: string;
  status: DocumentStatus;
  value: number;
}

export const warehouses = [
  { value: 'north', label: 'Północ' },
  { value: 'south', label: 'Południe' },
  { value: 'transit', label: 'Przeładunkowy' },
];

const statuses: DocumentStatus[] = [
  'pending',
  'approved',
  'draft',
  'approved',
  'pending',
  'archived',
  'approved',
  'rejected',
];

export const orders: Order[] = Array.from({ length: 40 }, (_, index) => ({
  id: `ZAM/2026/${1040 - index}`,
  contractor: `Kontrahent ${String(((index * 7) % 18) + 1).padStart(2, '0')}`,
  date: new Date(2026, 11, 15 - Math.floor(index * 1.4)),
  warehouse: warehouses[(index * 5) % 3].value,
  status: statuses[index % statuses.length],
  value: ((index * 7919) % 48000) + 129.9 + ((index * 37) % 100) / 100,
}));

export interface OrderFilters {
  search: string;
  status: string;
  warehouse: string;
}

export const noFilters: OrderFilters = { search: '', status: '', warehouse: '' };

export function filterOrders(rows: Order[], { search, status, warehouse }: OrderFilters) {
  const phrase = search.trim().toLowerCase();
  return rows.filter(
    (order) =>
      (!phrase ||
        order.id.toLowerCase().includes(phrase) ||
        order.contractor.toLowerCase().includes(phrase)) &&
      (!status || order.status === status) &&
      (!warehouse || order.warehouse === warehouse),
  );
}
