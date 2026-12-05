import type { ReactNode } from 'react';

import { Box, Stack, Typography } from '@mui/material';

interface StateMessageProps {
  icon: ReactNode;
  title: string;
  hint: string;
  action?: ReactNode;
  /** Heading level of the title. */
  headingComponent?: 'h1' | 'h2' | 'h3';
}

/** Centered empty, error or not-found message with an optional action. */
export const StateMessage = ({
  icon,
  title,
  hint,
  action,
  headingComponent = 'h2',
}: StateMessageProps) => (
  <Stack
    role="status"
    spacing={1.5}
    sx={{
      alignItems: 'center',
      textAlign: 'center',
      py: { xs: 6, md: 10 },
      px: 2,
      border: 1,
      borderStyle: 'dashed',
      borderColor: 'divider',
      borderRadius: 3,
    }}
  >
    <Box sx={{ color: 'text.disabled', '& svg': { fontSize: 48 } }}>{icon}</Box>
    <Typography
      variant="h6"
      component={headingComponent}
      sx={{ fontWeight: 600 }}
    >
      {title}
    </Typography>
    <Typography sx={{ color: 'text.secondary', maxWidth: 420 }}>
      {hint}
    </Typography>
    {action && (
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{ pt: 1 }}
      >
        {action}
      </Stack>
    )}
  </Stack>
);
