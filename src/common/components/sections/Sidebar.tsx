import type { ReactNode } from 'react';

import { Box, Stack, Typography, type Theme } from '@mui/material';

import { belowNavbar } from './stickyOffset';
import { eyebrowSx } from './styles';

/** A column that sticks under the navbar and scrolls on its own when long. */
export const stickySidebarSx = (theme: Theme) => ({
  position: 'sticky' as const,
  ...belowNavbar(theme, 24),
  maxHeight: 'calc(100vh - 112px)',
  overflowY: 'auto' as const,
  overscrollBehavior: 'contain' as const,
});

interface SidebarHeadingProps {
  id?: string;
  children: ReactNode;
  /** Shown at the end of the row, e.g. a "See all" link. */
  action?: ReactNode;
  /** Horizontal padding, to line up with the rows below (theme spacing). */
  inset?: number;
}

/** Small uppercase h2 at the top of a sidebar or side section. */
export const SidebarHeading = ({
  id,
  children,
  action,
  inset = 2,
}: SidebarHeadingProps) => (
  <Stack
    direction="row"
    sx={{
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 2,
      px: inset,
      mb: 1,
      minHeight: 32,
    }}
  >
    <Typography
      id={id}
      variant="body2"
      component="h2"
      sx={{ ...eyebrowSx, color: 'text.secondary', minWidth: 0 }}
    >
      {children}
    </Typography>
    {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
  </Stack>
);
