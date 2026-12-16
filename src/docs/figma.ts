/** The Figma library. The code is the source of truth, see DESIGN.md, section 7. */
export const FIGMA_FILE_URL = 'https://www.figma.com/design/re4crpJNAbCEwv04iKNXsM/Design-Library';

const nodeIds = {
  Alert: '5-610',
  Button: '3-465',
  Checkbox: '5-378',
  Chip: '5-530',
  Dialog: '5-741',
  Select: '4-610',
  Switch: '5-446',
  TextField: '4-470',
  DataTable: '8-2069',
  FilterBar: '8-376',
  PageHeader: '8-106',
  'Lista zamówień': '8-2074',
} as const;

export type FigmaNode = keyof typeof nodeIds;

export const figmaUrl = (name: FigmaNode) => `${FIGMA_FILE_URL}?node-id=${nodeIds[name]}`;

/** Story parameters that show the Figma component in the Design panel. */
export const figmaDesign = (name: FigmaNode) => ({
  design: { type: 'figma' as const, url: figmaUrl(name) },
});
