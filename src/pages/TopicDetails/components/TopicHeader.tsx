import {
  CalendarTodayOutlined as DateIcon,
  Home as HomeIcon,
  ScheduleOutlined as TimeIcon,
  VisibilityOutlined as ViewsIcon,
} from '@mui/icons-material';
import { Link as MuiLink, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import type { Crumb } from '../../../common/components/RRVBreadcrumbs';
import {
  formatDate,
  onDark,
  PageBand,
} from '../../../common/components/sections';
import { ShareBar } from '../../../common/components/share/ShareBar';
import { toLink } from '../../../helpers/utils/constants';
import {
  categoryLink,
  readingMinutes,
  topicShareUrl,
} from '../../../helpers/utils/topics';
import { PageRoutes } from '../../../RoutesConstants';


/** How far the cover image rises into the band (theme spacing). */
export const COVER_OVERLAP = { xs: 6, md: 10 } as const;

const Meta = ({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <Stack
    direction="row"
    spacing={0.75}
    sx={{ alignItems: 'center', '& svg': { fontSize: 18, opacity: 0.8 } }}
  >
    {icon}
    <Typography variant="body2" component="span">
      {children}
    </Typography>
  </Stack>
);

interface TopicHeaderProps {
  topic?: APP.ITopic;
  loading: boolean;
}

/** Breadcrumb, category, title, reading info and share. */
export const TopicHeader = ({ topic, loading }: TopicHeaderProps) => {
  const { t } = useTranslation();
  const category = topic?.category;

  const crumbs: Crumb[] = [
    { name: t('home'), route: toLink(), primaryIcon: HomeIcon },
    { name: t('topics'), route: toLink(PageRoutes.Topics) },
  ];
  if (category) {
    crumbs.push({ name: category.name, route: categoryLink(category.slug) });
  }
  if (topic) crumbs.push({ name: topic.title });

  return (
    <PageBand
      crumbs={crumbs}
      loading={loading}
      overlap={COVER_OVERLAP}
      eyebrow={
        category && (
          <MuiLink
            component={Link}
            to={categoryLink(category.slug)}
            underline="hover"
            color="inherit"
          >
            {category.name}
          </MuiLink>
        )
      }
      title={topic?.title}
    >
      {topic && (
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            mt: { xs: 2, md: 3 },
            justifyContent: 'space-between',
            alignItems: { sm: 'center' },
          }}
        >
          <Stack
            direction="row"
            sx={{
              flexWrap: 'wrap',
              columnGap: 2.5,
              rowGap: 1,
              color: onDark.text,
            }}
          >
            <Meta icon={<DateIcon />}>
              <time dateTime={topic.updatedAt}>
                {t('topicPage.updated', { date: formatDate(topic.updatedAt) })}
              </time>
            </Meta>
            <Meta icon={<TimeIcon />}>
              {t('topicPage.minRead', { count: readingMinutes(topic.content) })}
            </Meta>
            {typeof topic.views === 'number' && topic.views > 0 && (
              <Meta icon={<ViewsIcon />}>
                {t('topicPage.views', { count: topic.views })}
              </Meta>
            )}
          </Stack>
          <ShareBar url={topicShareUrl(topic.slug)} title={topic.title} dark />
        </Stack>
      )}
    </PageBand>
  );
};
