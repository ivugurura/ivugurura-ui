import { Box, ButtonBase, Skeleton, Stack, Typography } from '@mui/material';
import parse from 'html-react-parser';
import { Link } from 'react-router-dom';

import { toAssetPath } from '../../helpers/utils/constants';
import { topicLink } from '../../helpers/utils/topics';

import { clamp, formatDate } from './sections';

type RowTopic = Pick<
  APP.ITopic,
  'slug' | 'title' | 'coverImage' | 'updatedAt' | 'content'
>;

/** `regular`: home lists, with an excerpt from sm. `compact`: sidebars. */
export type TopicRowSize = 'regular' | 'compact';

const THUMB_WIDTH = { regular: { xs: 96, sm: 148 }, compact: 88 } as const;
const THUMB_HEIGHT = { regular: { xs: 72, sm: 111 }, compact: 66 } as const;
const PADDING = { regular: 1.5, compact: 1 } as const;

interface TopicRowProps {
  topic: RowTopic;
  size?: TopicRowSize;
}

/** Horizontal row: thumbnail, date, title and (regular) a short excerpt. */
export const TopicRow = ({ topic, size = 'regular' }: TopicRowProps) => {
  const compact = size === 'compact';
  return (
    <ButtonBase
      component={Link}
      to={topicLink(topic.slug)}
      sx={{
        width: 1,
        p: PADDING[size],
        gap: compact ? 1.5 : 2,
        borderRadius: 2,
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        textAlign: 'left',
        transition: 'background-color 0.2s ease',
        '& img': { transition: 'transform 0.4s ease' },
        '&:hover': { bgcolor: 'action.hover' },
        '&:hover img': { transform: 'scale(1.05)' },
        '&:hover .title': { color: 'primary.main' },
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          width: THUMB_WIDTH[size],
          aspectRatio: '4 / 3',
          borderRadius: 1.5,
          overflow: 'hidden',
          bgcolor: 'grey.100',
        }}
      >
        <Box
          component="img"
          src={toAssetPath(topic.coverImage)}
          alt=""
          loading="lazy"
          sx={{ width: 1, height: 1, objectFit: 'cover', display: 'block' }}
        />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant={compact ? 'caption' : 'body2'}
          component="p"
          sx={{
            color: 'primary.main',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            mb: 0.5,
          }}
        >
          {formatDate(topic.updatedAt)}
        </Typography>
        <Typography
          className="title"
          variant={compact ? 'body1' : 'h6'}
          component="h3"
          sx={{
            fontWeight: 600,
            lineHeight: 1.35,
            transition: 'color 0.2s ease',
            ...clamp(2),
          }}
        >
          {topic.title}
        </Typography>
        {!compact && (
          <Box
            sx={{
              ...clamp(2),
              display: { xs: 'none', sm: '-webkit-box' },
              mt: 0.5,
              color: 'text.secondary',
              typography: 'body1',
              lineHeight: 1.6,
              '& p': { m: 0, display: 'inline' },
            }}
          >
            {parse(topic.content || '')}
          </Box>
        )}
      </Box>
    </ButtonBase>
  );
};

export const TopicRowSkeleton = ({
  size = 'regular',
}: {
  size?: TopicRowSize;
}) => (
  <Stack
    direction="row"
    spacing={size === 'compact' ? 1.5 : 2}
    sx={{ p: PADDING[size] }}
    aria-hidden
  >
    <Skeleton
      variant="rounded"
      sx={{
        flexShrink: 0,
        width: THUMB_WIDTH[size],
        height: THUMB_HEIGHT[size],
      }}
    />
    <Box sx={{ flex: 1 }}>
      <Skeleton width="30%" />
      <Skeleton width="90%" height={size === 'compact' ? 24 : 28} />
      <Skeleton width="70%" />
    </Box>
  </Stack>
);
