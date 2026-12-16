import { forwardRef, type ElementType, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useMessages } from '@/i18n';

export interface BreadcrumbItem {
  label: string;
  /** Address of the page. Leave empty for the current page. */
  href?: string;
  /** Address for a router link passed in `component`. */
  to?: string;
}

export interface PageHeaderProps {
  /** Name of the view or document. The only `h1` on the page. */
  title: string;
  /** Path to the view, from the most general page. The last item is the current page. */
  breadcrumbs?: BreadcrumbItem[];
  /** Link of the breadcrumbs, e.g. the link of your router. Default: `a`. */
  component?: ElementType;
  /** Status next to the title: `<Chip status="pending" />`. */
  status?: ReactNode;
  /** One or two sentences: dates, owner, what the view is for. */
  description?: ReactNode;
  /** The most important action: one `contained` button. */
  primaryAction?: ReactNode;
  /** At most two less important actions: `outlined` buttons in a fragment. Put more in a menu. */
  secondaryActions?: ReactNode;
}

/** Top of every view: where I am, what I am looking at and what I can do here. */
export const PageHeader = forwardRef<HTMLElement, PageHeaderProps>(function PageHeader(
  {
    title,
    breadcrumbs,
    component = 'a',
    status,
    description,
    primaryAction,
    secondaryActions,
    ...props
  },
  ref,
) {
  const texts = useMessages();

  return (
    <Stack ref={ref} component="header" spacing={2} {...props}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs aria-label={texts.breadcrumbs}>
          {breadcrumbs.map(({ label, ...address }) =>
            address.href || address.to ? (
              <Link key={label} component={component} {...address}>
                {label}
              </Link>
            ) : (
              <Typography key={label} aria-current="page" color="textSecondary">
                {label}
              </Typography>
            ),
          )}
        </Breadcrumbs>
      )}

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 4, md: 6 }}
        sx={{ alignItems: { md: 'flex-start' }, justifyContent: 'space-between' }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Stack
            direction="row"
            useFlexGap
            sx={{ flexWrap: 'wrap', alignItems: 'center', columnGap: 3, rowGap: 1 }}
          >
            <Typography variant="h1" sx={{ overflowWrap: 'anywhere', minWidth: 0 }}>
              {title}
            </Typography>
            {status}
          </Stack>
          {description && (
            <Typography color="textSecondary" sx={{ mt: 1 }}>
              {description}
            </Typography>
          )}
        </Box>

        {(primaryAction || secondaryActions) && (
          <Stack
            direction="row"
            useFlexGap
            spacing={2}
            sx={{
              flexShrink: 0,
              flexWrap: 'wrap',
              // Mobile: buttons share the full width.
              '& > *': { flexGrow: { xs: 1, sm: 0 } },
            }}
          >
            {secondaryActions}
            {primaryAction}
          </Stack>
        )}
      </Stack>
    </Stack>
  );
});
