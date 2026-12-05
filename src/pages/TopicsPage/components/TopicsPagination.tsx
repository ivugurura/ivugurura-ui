import {
  Pagination,
  PaginationItem,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link } from 'react-router-dom';

interface TopicsPaginationProps {
  page: number;
  pageCount: number;
  hrefFor: (page: number) => string;
}

/** Numbered pages as real links, so back/forward and new tabs work. */
export const TopicsPagination = ({
  page,
  pageCount,
  hrefFor,
}: TopicsPaginationProps) => {
  const theme = useTheme();
  const isPhone = useMediaQuery(theme.breakpoints.down('sm'));
  if (pageCount <= 1) return null;
  return (
    <Pagination
      page={Math.min(page, pageCount)}
      count={pageCount}
      color="primary"
      shape="rounded"
      siblingCount={isPhone ? 0 : 1}
      boundaryCount={1}
      sx={{
        mt: { xs: 4, md: 6 },
        display: 'flex',
        justifyContent: 'center',
        // With no siblings on phones the row fits one line at 320px.
        '& .MuiPagination-ul': { flexWrap: 'nowrap' },
        '& .MuiPaginationItem-root': { minWidth: 40, height: 40 },
      }}
      renderItem={(item) => (
        <PaginationItem
          component={Link}
          to={hrefFor(item.page ?? 1)}
          {...item}
        />
      )}
    />
  );
};
