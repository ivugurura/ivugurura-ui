import { useCallback } from 'react';

import { useSearchParams } from 'react-router-dom';

/** URL keys: `t` stays for the links the navbar, footer and search already use. */
const KEYS = { category: 't', search: 'q', page: 'page' } as const;

export const TOPICS_PAGE_SIZE = 12;

export interface TopicsFilters {
  /** Category slug, '' for all topics. */
  category: string;
  search: string;
  /** 1-based. */
  page: number;
}

/** Build a `?…` string, dropping empty values and page 1. */
const toSearch = ({ category, search, page }: TopicsFilters) => {
  const params = new URLSearchParams();
  if (category) params.set(KEYS.category, category);
  if (search) params.set(KEYS.search, search);
  if (page > 1) params.set(KEYS.page, String(page));
  const query = params.toString();
  return query ? `?${query}` : '';
};

/** Category, search and page live in the URL so back/forward, refresh and shared links keep them. */
export const useTopicsFilters = () => {
  const [params, setParams] = useSearchParams();

  const filters: TopicsFilters = {
    category: params.get(KEYS.category) ?? '',
    search: (params.get(KEYS.search) ?? '').trim(),
    page: Math.max(1, Math.floor(Number(params.get(KEYS.page))) || 1),
  };

  /** Link target for a category: keeps the search, back to page 1. */
  const categoryHref = (category: string) =>
    toSearch({ ...filters, category, page: 1 }) || '?';

  const pageHref = (page: number) => toSearch({ ...filters, page }) || '?';

  /** Typing replaces the history entry rather than adding one per keystroke. */
  const setSearch = useCallback(
    (search: string) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (search) next.set(KEYS.search, search);
          else next.delete(KEYS.search);
          next.delete(KEYS.page);
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  /** Correct an out-of-range page without a new history entry. */
  const replacePage = useCallback(
    (page: number) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (page > 1) next.set(KEYS.page, String(page));
          else next.delete(KEYS.page);
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const clearFilters = () => setParams(new URLSearchParams());

  return {
    filters,
    categoryHref,
    pageHref,
    setSearch,
    replacePage,
    clearFilters,
  };
};
