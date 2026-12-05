import { ArrowForward } from '@mui/icons-material';
import { Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { TopicsCardSkeleton } from '../../../common/components/loaders';
import { Section } from '../../../common/components/sections';
import { toLink } from '../../../helpers/utils/constants';
import { actions, initials, type QueryHook } from '../../../redux/actions';
import { PageRoutes } from '../../../RoutesConstants';
import TopicItem from '../../TopicItem';

const CARD_SIZE = { xs: 12, sm: 6, md: 4 } as const;

interface LatestTopicsProps {
  count?: number;
  truncate?: number;
}

/** The most recently published topics, as a row of cards. */
export const LatestTopics = ({ count = 3, truncate = 148 }: LatestTopicsProps) => {
  const { t } = useTranslation();
  const useGetRecentTopics = actions.useGetRecentTopicsQuery as QueryHook<
    APP.ITopic[],
    { truncate: number }
  >;
  const { data, isFetching } = useGetRecentTopics({ truncate });
  const { data: topics } = data || initials.dataArr<APP.ITopic>();

  return (
    <Section
      tone="paper"
      eyebrow={t('teachings')}
      title={t('recentTopics')}
      action={{
        label: t('allTopics'),
        to: toLink(PageRoutes.Topics),
        icon: <ArrowForward />,
      }}
    >
      {isFetching ? (
        <TopicsCardSkeleton totalItems={count} itemsSize={CARD_SIZE} />
      ) : (
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {(topics ?? []).slice(0, count).map((topic) => (
            <Grid key={topic.slug} size={CARD_SIZE}>
              <TopicItem topic={topic} hasMore />
            </Grid>
          ))}
        </Grid>
      )}
    </Section>
  );
};
