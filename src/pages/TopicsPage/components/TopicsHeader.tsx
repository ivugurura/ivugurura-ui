import { Home as HomeIcon } from '@mui/icons-material';
import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

import {
  RRVBreadcrumbs,
  type Crumb,
} from '../../../common/components/RRVBreadcrumbs/Breadcrumbs';
import { eyebrowSx, navyGradient } from '../../../common/components/sections';
import { toLink } from '../../../helpers/utils/constants';
import { PageRoutes } from '../../../RoutesConstants';

import { TopicsSearch } from './TopicsSearch';

interface TopicsHeaderProps {
  /** Selected category, if any. */
  category?: APP.ICategory;
  search: string;
  onSearch: (search: string) => void;
}

/** Navy band: breadcrumb, page title and search. */
export const TopicsHeader = ({
  category,
  search,
  onSearch,
}: TopicsHeaderProps) => {
  const { t } = useTranslation();
  const topicsRoute = toLink(PageRoutes.Topics);

  const crumbs: Crumb[] = [
    { name: t('home'), route: toLink(), primaryIcon: HomeIcon },
    { name: t('topics'), route: topicsRoute },
  ];
  if (category) {
    crumbs.push({
      name: category.name,
      route: `${topicsRoute}?t=${category.slug}`,
    });
  }
  if (search) {
    crumbs.push({ name: t('topicsPage.searchCrumb', { search }) });
  }
  return (
    <Box
      component="header"
      sx={(theme) => ({
        color: 'common.white',
        background: navyGradient(theme),
      })}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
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
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="body2"
              component="p"
              sx={{ ...eyebrowSx, color: 'primary.light', mb: 1 }}
            >
              {t('teachings')}
            </Typography>
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                fontWeight: 700,
                lineHeight: 1.2,
                overflowWrap: 'anywhere',
              }}
            >
              {category?.name ?? t('allTopics')}
            </Typography>
          </Box>
          <Box sx={{ width: { xs: '100%', md: 380 }, flexShrink: 0 }}>
            <TopicsSearch value={search} onSearch={onSearch} />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};
