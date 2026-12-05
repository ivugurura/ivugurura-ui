import { Box, Skeleton } from '@mui/material';
import parse from 'html-react-parser';

import { toAssetPath } from '../../../helpers/utils/constants';

import { COVER_OVERLAP } from './TopicHeader';

const coverSx = {
  position: 'relative',
  mt: { xs: -COVER_OVERLAP.xs, md: -COVER_OVERLAP.md },
  aspectRatio: { xs: '4 / 3', sm: '16 / 9' },
  borderRadius: { xs: 2, md: 3 },
  overflow: 'hidden',
  bgcolor: 'grey.200',
  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.18)',
} as const;

/** Readable styles for the editor's HTML. */
const proseSx = {
  mt: { xs: 3, md: 5 },
  color: 'text.primary',
  fontSize: { xs: '1.0625rem', md: '1.125rem' },
  lineHeight: 1.8,
  overflowWrap: 'break-word',
  '& > :first-of-type': { mt: 0 },
  '& p': { mt: 0, mb: 2.5 },
  '& h1, & h2': {
    fontSize: { xs: '1.375rem', md: '1.625rem' },
    fontWeight: 700,
    lineHeight: 1.3,
    mt: 5,
    mb: 2,
  },
  '& h3, & h4, & h5, & h6': {
    fontSize: { xs: '1.1875rem', md: '1.3125rem' },
    fontWeight: 600,
    lineHeight: 1.35,
    mt: 4,
    mb: 1.5,
  },
  '& a': {
    color: 'primary.main',
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
  },
  '& strong, & b': { fontWeight: 700 },
  '& ul, & ol': { pl: 3, mt: 0, mb: 2.5 },
  '& li': { mb: 0.75 },
  '& blockquote': {
    mx: 0,
    my: 3,
    py: 0.5,
    pl: 2.5,
    borderLeft: 4,
    borderColor: 'primary.main',
    color: 'text.secondary',
    fontStyle: 'italic',
  },
  '& img, & video': {
    maxWidth: '100%',
    height: 'auto !important',
    borderRadius: 2,
  },
  '& iframe': {
    display: 'block',
    width: '100% !important',
    height: 'auto !important',
    aspectRatio: '16 / 9',
    border: 0,
    borderRadius: 2,
    my: 3,
  },
  '& figure': { mx: 0, my: 3 },
  '& table': {
    display: 'block',
    maxWidth: '100%',
    overflowX: 'auto',
    borderCollapse: 'collapse',
    my: 3,
  },
  '& th, & td': { border: 1, borderColor: 'divider', px: 1.5, py: 1 },
  '& hr': { border: 0, borderTop: 1, borderColor: 'divider', my: 4 },
  '& pre': { overflowX: 'auto' },
} as const;

export const TopicArticle = ({ topic }: { topic: APP.ITopic }) => (
  <Box component="article">
    <Box sx={coverSx}>
      <Box
        component="img"
        src={toAssetPath(topic.coverImage)}
        alt={topic.title}
        fetchPriority="high"
        sx={{ width: 1, height: 1, objectFit: 'cover', display: 'block' }}
      />
    </Box>
    <Box sx={proseSx}>{parse(topic.content || '')}</Box>
  </Box>
);

const LINE_WIDTHS = ['100%', '96%', '98%', '70%'];

export const TopicArticleSkeleton = () => (
  <Box aria-hidden>
    <Skeleton variant="rectangular" animation="wave" sx={coverSx} />
    <Box sx={{ mt: { xs: 3, md: 5 } }}>
      {Array.from({ length: 3 }, (_, p) => (
        <Box key={p} sx={{ mb: 3 }}>
          {LINE_WIDTHS.map((width, i) => (
            <Skeleton key={i} animation="wave" width={width} height={30} />
          ))}
        </Box>
      ))}
    </Box>
  </Box>
);
