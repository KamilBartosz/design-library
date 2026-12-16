import { figmaUrl, type FigmaNode } from './figma';

/** Link to a component or pattern in the Figma library, for the Docs pages. */
export function FigmaLink({ name }: { name: FigmaNode }) {
  return (
    <a href={figmaUrl(name)} target="_blank" rel="noreferrer">
      {name} w bibliotece Figma
    </a>
  );
}
