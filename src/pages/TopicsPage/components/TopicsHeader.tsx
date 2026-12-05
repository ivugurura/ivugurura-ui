import { Home as HomeIcon } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

import type { Crumb } from '../../../common/components/RRVBreadcrumbs';
import { PageBand } from '../../../common/components/sections';
import { toLink } from '../../../helpers/utils/constants';
import { categoryLink } from '../../../helpers/utils/topics';
import { PageRoutes } from '../../../RoutesConstants';

import { TopicsSearch } from './TopicsSearch';

interface TopicsHeaderProps {
  /** Selected category, if any. */
  category?: APP.ICategory;
  search: string;
  onSearch: (search: string) => void;
}

/** Breadcrumb, page title and search. */
export const TopicsHeader = ({
  category,
  search,
  onSearch,
}: TopicsHeaderProps) => {
  const { t } = useTranslation();

  const crumbs: Crumb[] = [
    { name: t('home'), route: toLink(), primaryIcon: HomeIcon },
    { name: t('topics'), route: toLink(PageRoutes.Topics) },
  ];
  if (category) {
    crumbs.push({ name: category.name, route: categoryLink(category.slug) });
  }
  if (search) {
    crumbs.push({ name: t('topicsPage.searchCrumb', { search }) });
  }

  return (
    <PageBand
      crumbs={crumbs}
      eyebrow={t('teachings')}
      title={category?.name ?? t('allTopics')}
      aside={<TopicsSearch value={search} onSearch={onSearch} />}
    />
  );
};
