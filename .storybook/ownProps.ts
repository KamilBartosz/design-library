import type { ComponentType } from 'react';

/**
 * Limits the props table and the Controls panel to the props that matter in the library.
 * The rest comes from MUI and is documented there (linked on every Docs page).
 */
export const ownProps = (component: ComponentType<never>, include: string[]) => ({
  controls: { include },
  docs: { argTypes: { of: component, include } },
});
