import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  Skeleton,
  Stack,
} from '@mui/material';

import { CARD_GRID_SPACING, CARD_SIZE, CARD_IMAGE_HEIGHT } from './layout';

/** Same box sizes as `TopicItem` in card mode, so nothing shifts when data lands. */
const TopicCardSkeleton = () => (
  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <Skeleton
      variant="rectangular"
      animation="wave"
      sx={{ height: CARD_IMAGE_HEIGHT }}
    />
    <CardContent sx={{ flex: 1, p: 2.5 }}>
      <Skeleton animation="wave" width="32%" height={20} sx={{ mb: 0.75 }} />
      <Skeleton animation="wave" width="95%" height={28} />
      <Skeleton animation="wave" width="60%" height={28} sx={{ mb: 1 }} />
      <Skeleton animation="wave" height={22} />
      <Skeleton animation="wave" height={22} />
      <Skeleton animation="wave" width="75%" height={22} />
    </CardContent>
    <Divider />
    <Stack
      direction="row"
      sx={{
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 2.5,
        py: 1,
      }}
    >
      <Skeleton animation="wave" width={72} height={24} />
      <Skeleton animation="wave" variant="circular" width={32} height={32} />
    </Stack>
  </Card>
);

export const TopicsGridSkeleton = ({ count }: { count: number }) => (
  <Grid container spacing={CARD_GRID_SPACING} aria-hidden>
    {Array.from({ length: count }, (_, i) => (
      <Grid key={i} size={CARD_SIZE}>
        <TopicCardSkeleton />
      </Grid>
    ))}
  </Grid>
);

const NAME_WIDTHS = ['70%', '55%', '80%', '60%', '75%', '50%'];

/** Rows of the desktop category sidebar. */
export const CategoryListSkeleton = ({ count = 6 }: { count?: number }) => (
  <Box aria-hidden>
    {Array.from({ length: count }, (_, i) => (
      <Stack
        key={i}
        direction="row"
        sx={{ alignItems: 'center', gap: 2, px: 2, height: 44 }}
      >
        <Skeleton width={NAME_WIDTHS[i % NAME_WIDTHS.length]} height={22} />
        <Skeleton
          variant="rounded"
          width={28}
          height={20}
          sx={{ ml: 'auto', borderRadius: 5 }}
        />
      </Stack>
    ))}
  </Box>
);

const CHIP_WIDTHS = [64, 96, 80, 112, 72];

/** The mobile chip row. */
export const CategoryChipsSkeleton = () => (
  <Stack direction="row" spacing={1} sx={{ overflow: 'hidden' }} aria-hidden>
    {CHIP_WIDTHS.map((width, i) => (
      <Skeleton
        key={i}
        variant="rounded"
        width={width}
        height={40}
        sx={{ flexShrink: 0, borderRadius: 5 }}
      />
    ))}
  </Stack>
);
