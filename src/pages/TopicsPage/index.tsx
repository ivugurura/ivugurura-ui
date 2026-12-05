import { useEffect, useRef } from 'react';

import { Box, Container, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { PageHelmet } from '../../common/components/wrappers';
import { actions, initials, type QueryHook } from '../../redux/actions';

import { CategoryChips, CategorySidebar } from './components/CategoryNav';
import { SIDEBAR_WIDTH } from './components/layout';
import { TopicsHeader } from './components/TopicsHeader';
import { TopicsPagination } from './components/TopicsPagination';
import { TopicsResults } from './components/TopicsResults';
import { TOPICS_PAGE_SIZE, useTopicsFilters } from './hooks/useTopicsFilters';

interface ListTopicsArgs {
  truncate: number;
  page: number;
  pageSize: number;
  category: string;
  search: string;
}

const useListTopics = actions.useListTopicsQuery as QueryHook<
  APP.ITopic[],
  ListTopicsArgs
>;
const useListCategory = actions.useListCategoryQuery as QueryHook<
  APP.ICategory[],
  { categoryType: string }
>;

const TopicsPage = () => {
  const { t } = useTranslation();
  const {
    filters,
    categoryHref,
    pageHref,
    setSearch,
    replacePage,
    clearFilters,
  } = useTopicsFilters();
  const { page, search } = filters;

  const categoriesQuery = useListCategory({ categoryType: 'with-topics' });
  const categories = categoriesQuery.data?.data ?? [];
  const categoriesLoading = !categoriesQuery.data && !categoriesQuery.isError;
  // An unknown slug falls back to all topics.
  const category = categories.find((c) => c.slug === filters.category);

  // Wait for the category id, or we'd flash all topics first.
  const waitingForCategory = Boolean(filters.category) && categoriesLoading;
  const topicsQuery = useListTopics(
    {
      truncate: 148,
      page,
      pageSize: TOPICS_PAGE_SIZE,
      category: category?.id ?? '',
      // The URL builder inserts values as they are.
      search: encodeURIComponent(search),
    },
    { skip: waitingForCategory },
  );
  // `currentData` is empty while new args load, so cached pages show at once.
  const { data: topics, totalItems = 0 } =
    topicsQuery.currentData ?? initials.dataArr<APP.ITopic>();
  const topicsError = topicsQuery.isError && !topicsQuery.isFetching;
  const topicsLoading =
    !topicsError && (waitingForCategory || !topicsQuery.currentData);
  const pageCount = Math.ceil(totalItems / TOPICS_PAGE_SIZE);

  // A page past the end (old link, fewer topics now): go to the last one.
  useEffect(() => {
    if (!topicsLoading && pageCount > 0 && page > pageCount) {
      replacePage(pageCount);
    }
  }, [topicsLoading, page, pageCount, replacePage]);

  // After a filter or page change, bring the results top back into view
  // if the reader had scrolled past it.
  const resultsRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = resultsRef.current;
    if (!el) return;
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (el.getBoundingClientRect().top < margin) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [page, filters.category, search]);

  const navProps = {
    categories,
    selected: category?.slug ?? '',
    loading: categoriesLoading,
    hrefFor: categoryHref,
  };

  return (
    <PageHelmet
      title={category ? `${category.name} · ${t('topics')}` : t('topics')}
    >
      <TopicsHeader category={category} search={search} onSearch={setSearch} />
      <CategoryChips {...navProps} />
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {/* Flex gap skips the hidden sidebar, so phones get no left offset. */}
        <Stack direction="row" spacing={4} useFlexGap>
          <Box
            sx={{
              display: { xs: 'none', md: 'block' },
              width: SIDEBAR_WIDTH,
              flexShrink: 0,
            }}
          >
            <CategorySidebar {...navProps} />
          </Box>
          <Box
            ref={resultsRef}
            sx={{
              flex: 1,
              minWidth: 0,
              // Clear the sticky navbar (and the chip row below md).
              scrollMarginTop: { xs: 136, sm: 144, md: 88 },
            }}
          >
            <TopicsResults
              topics={topics}
              total={totalItems}
              loading={topicsLoading}
              error={topicsError}
              categoryName={category?.name}
              search={search}
              skeletonCount={TOPICS_PAGE_SIZE}
              allTopicsHref="?"
              onClearFilters={clearFilters}
              onRetry={topicsQuery.refetch}
            />
            {!topicsLoading && !topicsError && (
              <TopicsPagination
                page={page}
                pageCount={pageCount}
                hrefFor={pageHref}
              />
            )}
          </Box>
        </Stack>
      </Container>
    </PageHelmet>
  );
};

export default TopicsPage;
