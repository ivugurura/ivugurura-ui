import type { ReactNode } from 'react';

import { Box, Container, Skeleton, Stack, Typography } from '@mui/material';

import { RRVBreadcrumbs, type Crumb } from '../RRVBreadcrumbs';

import { eyebrowSx, navyGradient } from './styles';

const darkSkeleton = { bgcolor: 'rgba(255, 255, 255, 0.12)' } as const;

interface PageBandProps {
  crumbs: Crumb[];
  /** Small uppercase label above the title (text or a link). */
  eyebrow?: ReactNode;
  title?: ReactNode;
  /** Beside the title from md up, under it on phones (e.g. a search box). */
  aside?: ReactNode;
  /** Under the title row (e.g. meta and share). */
  children?: ReactNode;
  loading?: boolean;
  /** Extra bottom padding, for content that overlaps the band (theme spacing). */
  overlap?: { xs: number; md: number };
}

/** Navy page header used by inner pages: breadcrumb, eyebrow, h1. */
export const PageBand = ({
  crumbs,
  eyebrow,
  title,
  aside,
  children,
  loading = false,
  overlap = { xs: 0, md: 0 },
}: PageBandProps) => (
  <Box
    component="header"
    sx={(theme) => ({ color: 'common.white', background: navyGradient(theme) })}
  >
    <Container
      maxWidth="lg"
      sx={{
        pt: { xs: 3, md: 5 },
        pb: { xs: 3 + overlap.xs, md: 5 + overlap.md },
      }}
    >
      {loading ? (
        <Box aria-hidden>
          <Skeleton width={220} height={24} sx={darkSkeleton} />
          <Skeleton width={120} height={20} sx={{ ...darkSkeleton, mt: 3 }} />
          <Skeleton width="85%" height={48} sx={darkSkeleton} />
          <Skeleton width="55%" height={48} sx={darkSkeleton} />
          <Skeleton width={280} height={24} sx={{ ...darkSkeleton, mt: 2 }} />
        </Box>
      ) : (
        <>
          <RRVBreadcrumbs crumbs={crumbs} dark maxItems={3} />
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 2.5, md: 4 }}
            sx={{
              mt: { xs: 2.5, md: 4 },
              alignItems: { md: 'flex-end' },
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ minWidth: 0, maxWidth: 820 }}>
              {eyebrow && (
                <Box
                  sx={{
                    typography: 'body2',
                    ...eyebrowSx,
                    color: 'primary.light',
                    mb: 1,
                  }}
                >
                  {eyebrow}
                </Box>
              )}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '1.75rem', sm: '2.125rem', md: '2.5rem' },
                  fontWeight: 700,
                  lineHeight: 1.2,
                  overflowWrap: 'anywhere',
                }}
              >
                {title}
              </Typography>
            </Box>
            {aside && (
              <Box sx={{ width: { xs: '100%', md: 380 }, flexShrink: 0 }}>
                {aside}
              </Box>
            )}
          </Stack>
          {children}
        </>
      )}
    </Container>
  </Box>
);
