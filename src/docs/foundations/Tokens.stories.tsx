import preview from '../../../.storybook/preview';
import { global, refName, semanticRefs } from '../../tokens';
import { DocsTable, TokenName } from './shared';

const meta = preview.meta({
  title: 'Foundations/Tokens',
  parameters: { controls: { disable: true } },
});

export const Layers = meta.story({
  name: 'Trzy warstwy',
  render: () => (
    <DocsTable
      label="Trzy warstwy tokenów"
      columns={['Warstwa', 'Token', 'Wskazuje na', 'Plik']}
      rows={[
        ['Component (wyjątek)', 'button.accent.text', 'color.accent.text', 'component.ts'],
        [
          'Semantic (rola)',
          'color.accent.text',
          refName(semanticRefs.light.accent.text),
          'semantic.ts',
        ],
        ['Global (surowa wartość)', 'color.orange.700', global.color.orange[700], 'global.ts'],
      ].map(([layer, token, target, file]) => ({
        key: token,
        cells: [
          layer,
          <TokenName>{token}</TokenName>,
          <TokenName>{target}</TokenName>,
          <TokenName>src/tokens/{file}</TokenName>,
        ],
      }))}
    />
  ),
});

export const Naming = meta.story({
  name: 'Nazwy: kod i Figma',
  render: () => (
    <DocsTable
      label="Nazwy tokenów w kodzie i w Figmie"
      columns={['Kod', 'Figma', 'Kolekcja w Figmie']}
      rows={[
        ['color.orange.500', 'Primitives'],
        ['space.4', 'Primitives'],
        ['color.text.primary', 'Semantic (Light, Dark)'],
        ['button.accent.text', 'Component'],
        ['density.field-height', 'Density (Compact, Comfortable)'],
      ].map(([token, collection]) => ({
        key: token,
        cells: [
          <TokenName>{token}</TokenName>,
          <TokenName>{token.replaceAll('.', '/')}</TokenName>,
          collection,
        ],
      }))}
    />
  ),
});
