/** Density modes, values in px. The toolbar switch arrives in stage 3. */
export const density = {
  compact: { 'field-height': 32, 'table-row-height': 36 },
  comfortable: { 'field-height': 40, 'table-row-height': 52 },
} as const;

export type Density = keyof typeof density;
