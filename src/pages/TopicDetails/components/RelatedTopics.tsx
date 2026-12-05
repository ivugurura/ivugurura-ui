import { ArrowForward } from '@mui/icons-material';
import { Box, Button, Skeleton, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import {
  SidebarHeading,
  stickySidebarSx,
} from '../../../common/components/sections';
import {
  TopicRow,
  TopicRowSkeleton,
} from '../../../common/components/TopicRow';
import { categoryLink } from '../../../helpers/utils/topics';

interface RelatedTopicsProps {
  category?: APP.ITopicCategory;
  loading: boolean;
  /** Sticky sidebar (md and up) or a section under the article. */
  variant: 'sidebar' | 'inline';
  limit?: number;
}

/** Other topics in the same category. Hidden when there are none. */
export const RelatedTopics = ({
  category,
  loading,
  variant,
  limit = 10,
}: RelatedTopicsProps) => {
  const { t } = useTranslation();
  const topics = category?.relatedTopics.slice(0, limit) ?? [];
  if (!loading && (!category || topics.length === 0)) return null;

  const sidebar = variant === 'sidebar';
  const headingId = `related-${variant}`;

  return (
    <Box
      component={sidebar ? 'aside' : 'section'}
      aria-labelledby={headingId}
      sx={
        sidebar
          ? stickySidebarSx
          : { mt: 6, pt: 4, borderTop: 1, borderColor: 'divider' }
      }
    >
      <SidebarHeading
        id={headingId}
        inset={1}
        action={
          category &&
          !loading && (
            <Button
              component={Link}
              to={categoryLink(category.slug)}
              size="small"
              endIcon={<ArrowForward />}
            >
              {t('topicPage.seeAll')}
            </Button>
          )
        }
      >
        {loading || !category ? (
          <Skeleton width={160} />
        ) : (
          t('topicPage.moreIn', { category: category.name })
        )}
      </SidebarHeading>
      <Stack spacing={0.5}>
        {loading
          ? Array.from({ length: sidebar ? 5 : 3 }, (_, i) => (
              <TopicRowSkeleton key={i} size="compact" />
            ))
          : topics.map((topic) => (
              <TopicRow key={topic.slug} topic={topic} size="compact" />
            ))}
      </Stack>
    </Box>
  );
};
