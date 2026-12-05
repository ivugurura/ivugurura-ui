import {
  ErrorOutline as ErrorIcon,
  FilterAltOff as ClearIcon,
  SearchOff as NoResultsIcon,
} from '@mui/icons-material';
import { Box, Button, Grid, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { StateMessage } from '../../../common/components/StateMessage';
import TopicItem from '../../TopicItem';

import { CARD_GRID_SPACING, CARD_SIZE } from './layout';
import { TopicsGridSkeleton } from './skeletons';

interface TopicsResultsProps {
  topics: APP.ITopic[];
  total: number;
  loading: boolean;
  error: boolean;
  categoryName?: string;
  search: string;
  skeletonCount: number;
  allTopicsHref: string;
  onClearFilters: () => void;
  onRetry: () => void;
}

/** Results line, the card grid, and the loading, empty and error states. */
export const TopicsResults = ({
  topics,
  total,
  loading,
  error,
  categoryName,
  search,
  skeletonCount,
  allTopicsHref,
  onClearFilters,
  onRetry,
}: TopicsResultsProps) => {
  const { t } = useTranslation();
  const filtered = Boolean(categoryName || search);

  const summary = [
    t('topicsPage.resultsCount', { count: total }),
    categoryName && t('topicsPage.inCategory', { category: categoryName }),
    search && t('topicsPage.forSearch', { search }),
  ]
    .filter(Boolean)
    .join(' ');

  let content: React.ReactNode;
  if (error) {
    content = (
      <StateMessage
        icon={<ErrorIcon />}
        title={t('topicsPage.errorTitle')}
        hint={t('topicsPage.errorHint')}
        action={
          <Button variant="contained" onClick={onRetry}>
            {t('topicsPage.retry')}
          </Button>
        }
      />
    );
  } else if (loading) {
    content = <TopicsGridSkeleton count={skeletonCount} />;
  } else if (topics.length === 0) {
    content = (
      <StateMessage
        icon={<NoResultsIcon />}
        title={t('topicsPage.noTopicsTitle')}
        hint={
          search ? t('topicsPage.noTopicsHint') : t('topicsPage.noTopicsEmpty')
        }
        action={
          filtered && (
            <Button variant="outlined" component={Link} to={allTopicsHref}>
              {t('topicsPage.browseAll')}
            </Button>
          )
        }
      />
    );
  } else {
    content = (
      <Grid container spacing={CARD_GRID_SPACING}>
        {topics.map((topic) => (
          <Grid key={topic.slug} size={CARD_SIZE}>
            <TopicItem topic={topic} hasMore />
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          minHeight: 40,
          mb: 2,
        }}
      >
        <Typography
          aria-live="polite"
          sx={{
            color: 'text.secondary',
            minWidth: 0,
            overflowWrap: 'anywhere',
          }}
        >
          {loading || error ? ' ' : summary}
        </Typography>
        {filtered && (
          <Button
            size="small"
            startIcon={<ClearIcon />}
            onClick={onClearFilters}
            sx={{ flexShrink: 0 }}
          >
            {t('topicsPage.clearFilters')}
          </Button>
        )}
      </Stack>
      {content}
    </Box>
  );
};
