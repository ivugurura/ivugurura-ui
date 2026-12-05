import { ArrowForward } from '@mui/icons-material';
import { Divider, Grid, Skeleton, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { Section } from '../../../common/components/sections';
import {
  TopicRow,
  TopicRowSkeleton,
} from '../../../common/components/TopicRow';
import { toLink } from '../../../helpers/utils/constants';
import { actions, initials, type QueryHook } from '../../../redux/actions';
import { PageRoutes } from '../../../RoutesConstants';
import TopicItem from '../../TopicItem';

interface FeaturedTopicsProps {
  truncate?: number;
  /** Topics shown in the list beside the featured one. */
  listSize?: number;
}

/** Topics an admin marked for the home page: one large card plus a list. */
export const FeaturedTopics = ({
  truncate = 160,
  listSize = 3,
}: FeaturedTopicsProps) => {
  const { t } = useTranslation();
  const useGetCsTopics = actions.useGetCsTopicsQuery as QueryHook<
    APP.ITopic[],
    { truncate: number }
  >;
  const { data, isFetching } = useGetCsTopics({ truncate });
  const { data: topics } = data || initials.dataArr<APP.ITopic>();

  const [featured, ...others] = topics ?? [];
  const list = others.slice(0, listSize);
  const hasList = isFetching || list.length > 0;

  if (!isFetching && !featured) return null;

  return (
    <Section
      tone="paper"
      eyebrow={t('readOurBlog')}
      title={t('latest')}
      action={{
        label: t('allTopics'),
        to: toLink(PageRoutes.Topics),
        icon: <ArrowForward />,
      }}
    >
      <Grid container spacing={{ xs: 3, md: 4 }}>
        <Grid size={{ xs: 12, md: hasList ? 6 : 12 }}>
          {isFetching ? (
            <Skeleton variant="rounded" height={480} sx={{ borderRadius: 3 }} />
          ) : (
            <TopicItem topic={featured} imageHeight={280} hasMore />
          )}
        </Grid>
        {hasList && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack
              divider={<Divider flexItem sx={{ mx: 1.5 }} />}
              sx={{
                mx: -1.5,
                my: -1.5,
                height: { md: 'calc(100% + 24px)' },
                justifyContent: { md: 'space-between' },
              }}
            >
              {isFetching
                ? Array.from({ length: listSize }, (_, i) => (
                    <TopicRowSkeleton key={i} />
                  ))
                : list.map((topic) => (
                    <TopicRow key={topic.slug} topic={topic} />
                  ))}
            </Stack>
          </Grid>
        )}
      </Grid>
    </Section>
  );
};
