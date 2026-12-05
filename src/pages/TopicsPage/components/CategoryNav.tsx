import { useLayoutEffect, useRef } from 'react';

import {
  Box,
  Chip,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { eyebrowSx } from '../../../common/components/sections';

import { CategoryChipsSkeleton, CategoryListSkeleton } from './skeletons';
import { belowNavbar } from './stickyOffset';

interface CategoryNavProps {
  categories: APP.ICategory[];
  /** Selected slug, '' for all topics. */
  selected: string;
  loading: boolean;
  hrefFor: (slug: string) => string;
}

interface Option {
  slug: string;
  name: string;
  count?: number;
}

const useOptions = (categories: APP.ICategory[]): Option[] => {
  const { t } = useTranslation();
  const counts = categories.map((c) => c.topicsCount);
  const total = counts.every((c) => typeof c === 'number')
    ? counts.reduce((sum, c) => sum + c, 0)
    : undefined;
  return [
    { slug: '', name: t('allTopics'), count: total },
    ...categories.map((c) => ({
      slug: c.slug,
      name: c.name,
      count: c.topicsCount,
    })),
  ];
};

/** md and up: a sticky list beside the topics. */
export const CategorySidebar = ({
  categories,
  selected,
  loading,
  hrefFor,
}: CategoryNavProps) => {
  const { t } = useTranslation();
  const options = useOptions(categories);

  return (
    <Box
      component="nav"
      aria-label={t('topicsPage.categories')}
      sx={(theme) => ({
        position: 'sticky',
        ...belowNavbar(theme, 24),
        maxHeight: 'calc(100vh - 112px)',
        overflowY: 'auto',
        overscrollBehavior: 'contain',
      })}
    >
      <Typography
        variant="body2"
        component="h2"
        sx={{ ...eyebrowSx, color: 'text.secondary', px: 2, mb: 1 }}
      >
        {t('topicsPage.categories')}
      </Typography>
      {loading ? (
        <CategoryListSkeleton />
      ) : (
        <List disablePadding>
          {options.map(({ slug, name, count }) => {
            const isSelected = slug === selected;
            return (
              <ListItemButton
                key={slug || 'all'}
                component={Link}
                to={hrefFor(slug)}
                selected={isSelected}
                aria-current={isSelected ? 'page' : undefined}
                sx={{
                  minHeight: 44,
                  px: 2,
                  borderRadius: 1.5,
                  borderLeft: '3px solid transparent',
                  '&.Mui-selected': {
                    borderLeftColor: 'primary.main',
                    color: 'primary.main',
                    '& .count': {
                      bgcolor: 'primary.main',
                      color: 'primary.contrastText',
                    },
                  },
                }}
              >
                <ListItemText
                  primary={name}
                  slotProps={{
                    primary: {
                      noWrap: true,
                      title: name,
                      fontWeight: isSelected ? 600 : 400,
                    },
                  }}
                />
                {count !== undefined && (
                  <Box
                    component="span"
                    className="count"
                    sx={{
                      ml: 1.5,
                      px: 1,
                      minWidth: 28,
                      borderRadius: 5,
                      textAlign: 'center',
                      typography: 'caption',
                      fontWeight: 600,
                      lineHeight: '20px',
                      bgcolor: 'action.selected',
                      color: 'text.secondary',
                    }}
                  >
                    {count}
                  </Box>
                )}
              </ListItemButton>
            );
          })}
        </List>
      )}
    </Box>
  );
};

/** Below md: a row of chips pinned under the navbar that scrolls sideways. */
export const CategoryChips = ({
  categories,
  selected,
  loading,
  hrefFor,
}: CategoryNavProps) => {
  const { t } = useTranslation();
  const options = useOptions(categories);
  const scroller = useRef<HTMLDivElement>(null);

  // Center the selected chip without scrolling the page.
  useLayoutEffect(() => {
    const row = scroller.current;
    const chip = row?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!row || !chip) return;
    row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
  }, [selected, loading]);

  return (
    <Box
      component="nav"
      aria-label={t('topicsPage.categories')}
      sx={(theme) => ({
        display: { md: 'none' },
        position: 'sticky',
        ...belowNavbar(theme, 1),
        zIndex: theme.zIndex.appBar - 1,
        bgcolor: 'background.default',
        borderBottom: 1,
        borderColor: 'divider',
      })}
    >
      <Box
        ref={scroller}
        sx={{
          display: 'flex',
          gap: 1,
          px: { xs: 2, sm: 3 },
          py: 1.25,
          overflowX: 'auto',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          scrollSnapType: 'x proximity',
          scrollPaddingInline: 16,
        }}
      >
        {loading ? (
          <CategoryChipsSkeleton />
        ) : (
          options.map(({ slug, name, count }) => {
            const isSelected = slug === selected;
            return (
              <Chip
                key={slug || 'all'}
                component={Link}
                to={hrefFor(slug)}
                clickable
                aria-current={isSelected ? 'page' : undefined}
                color={isSelected ? 'primary' : 'default'}
                variant={isSelected ? 'filled' : 'outlined'}
                label={count !== undefined ? `${name} · ${count}` : name}
                sx={{
                  height: 40,
                  px: 0.5,
                  flexShrink: 0,
                  borderRadius: 5,
                  fontWeight: isSelected ? 600 : 500,
                  scrollSnapAlign: 'start',
                  bgcolor: isSelected ? undefined : 'background.paper',
                }}
              />
            );
          })
        )}
      </Box>
    </Box>
  );
};
