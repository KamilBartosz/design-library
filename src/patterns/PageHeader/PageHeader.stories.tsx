import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { expect } from 'storybook/test';
import { ownProps } from '../../../.storybook/ownProps';
import preview from '../../../.storybook/preview';
import { figmaDesign } from '../../docs/figma';
import { Button } from '../../components/Button';
import { Chip } from '../../components/Chip';
import { PageHeader } from './PageHeader';

/** Stands in for the link of a router: takes `to` instead of `href`. */
const RouterLink = forwardRef<
  HTMLAnchorElement,
  AnchorHTMLAttributes<HTMLAnchorElement> & { to?: string }
>(function RouterLink({ to, children, ...props }, ref) {
  return (
    <a ref={ref} href={`#${to}`} data-router-link {...props}>
      {children}
    </a>
  );
});

const meta = preview.meta({
  title: 'ERP Patterns/PageHeader',
  component: PageHeader,
  tags: ['new'],
  parameters: {
    ...ownProps(PageHeader, [
      'title',
      'breadcrumbs',
      'component',
      'status',
      'description',
      'primaryAction',
      'secondaryActions',
    ]),
    ...figmaDesign('PageHeader'),
  },
  args: {
    title: 'Zamówienia',
    breadcrumbs: [
      { label: 'Start', href: '#start' },
      { label: 'Sprzedaż', href: '#sprzedaz' },
      { label: 'Zamówienia' },
    ],
  },
});

export const List = meta.story({
  args: {
    description: 'Zamówienia kontrahentów ze wszystkich magazynów.',
    primaryAction: <Button>Dodaj zamówienie</Button>,
    secondaryActions: <Button variant="outlined">Importuj zamówienia</Button>,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Zamówienia');
    const path = canvas.getByRole('navigation', { name: 'Ścieżka nawigacji' });
    await expect(path.querySelector('[aria-current="page"]')).toHaveTextContent('Zamówienia');
  },
});

export const DocumentWithStatus = meta.story({
  args: {
    title: 'ZAM/2026/1040',
    breadcrumbs: [
      { label: 'Start', href: '#start' },
      { label: 'Zamówienia', href: '#zamowienia' },
      { label: 'ZAM/2026/1040' },
    ],
    status: <Chip status="pending" />,
    description: 'Kontrahent 01, Magazyn Północ, utworzone 15.12.2026',
    primaryAction: <Button>Zatwierdź zamówienie</Button>,
    secondaryActions: (
      <>
        <Button variant="outlined">Edytuj</Button>
        <Button variant="outlined" color="error">
          Odrzuć
        </Button>
      </>
    ),
  },
});

export const LongTitle = meta.story({
  args: {
    title:
      'Zamówienie zbiorcze na materiały biurowe i opakowania zbiorcze dla magazynu przeładunkowego, dostawa w trzech partiach',
    breadcrumbs: [
      { label: 'Start', href: '#start' },
      { label: 'Zamówienia', href: '#zamowienia' },
      { label: 'ZAM/2026/1038' },
    ],
    status: <Chip status="draft" />,
    primaryAction: <Button>Zatwierdź zamówienie</Button>,
    secondaryActions: <Button variant="outlined">Edytuj</Button>,
  },
});

export const WithoutActions = meta.story({
  args: { title: 'Historia zmian', breadcrumbs: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
    await expect(canvas.queryByRole('navigation')).not.toBeInTheDocument();
  },
});

export const WithRouterLink = meta.story({
  args: {
    component: RouterLink,
    breadcrumbs: [{ label: 'Sprzedaż', to: '/sales' }, { label: 'Zamówienia' }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Sprzedaż' })).toHaveAttribute(
      'data-router-link',
    );
  },
});
