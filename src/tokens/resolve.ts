import { color } from './global.ts';

type Palette = typeof color;

/** Reference to a global color, e.g. `{color.orange.500}`. A typo is a compile error. */
export type ColorRef = {
  [Scale in keyof Palette]: `{color.${Scale}.${keyof Palette[Scale] & number}}`;
}[keyof Palette];

export interface ColorRefTree {
  readonly [key: string]: ColorRef | ColorRefTree;
}

/** Same structure, but every leaf is `Leaf`. */
export type MapLeaves<T, Leaf> = {
  readonly [K in keyof T]: T[K] extends string ? Leaf : MapLeaves<T[K], Leaf>;
};

/** `{color.orange.500}` → `color.orange.500` */
export const refName = (ref: string) => ref.slice(1, -1);

export function resolveRef(ref: ColorRef): string {
  const [, scale, step] = refName(ref).split('.');
  const value = (color as Record<string, Record<string, string>>)[scale]?.[step];
  if (!value) throw new Error(`Unknown token reference: ${ref}`);
  return value;
}

/** Replaces every reference in the tree with its raw value. */
export function resolveTree<T extends object>(tree: T): MapLeaves<T, string> {
  return Object.fromEntries(
    Object.entries(tree).map(([key, value]) => [
      key,
      typeof value === 'string' ? resolveRef(value as ColorRef) : resolveTree(value),
    ]),
  ) as MapLeaves<T, string>;
}

/** Flattens a tree to `[['bg.canvas', leaf], …]`. */
export function flattenTree(tree: object, prefix = ''): [path: string, value: string][] {
  return Object.entries(tree).flatMap(([key, value]): [string, string][] => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'string' ? [[path, value]] : flattenTree(value, path);
  });
}
