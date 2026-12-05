import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

import {
  ArrowForward,
  Close as CloseIcon,
  FolderOutlined as CategoryIcon,
  History as HistoryIcon,
  Search as SearchIcon,
  SearchOff as NoResultsIcon,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  IconButton,
  InputBase,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { actions, type QueryHook } from '@redux/actions';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { toAssetPath, toLink } from '../../../helpers/utils/constants';
import { categoryLink, topicLink } from '../../../helpers/utils/topics';
import { PageRoutes } from '../../../RoutesConstants';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { clamp, eyebrowSx, formatDate } from '../sections';

const MIN_LENGTH = 2;
const DEBOUNCE_MS = 300;
const RECENT_KEY = 'rrv-recent-searches';
const MAX_RECENT = 5;

const useSearchSystem = actions.useSearchSystemQuery as QueryHook<
  APP.ISearchData,
  { searchKey: string }
>;

type Item =
  | { kind: 'category'; id: string; label: string; to: string }
  | { kind: 'topic'; id: string; topic: APP.ITopic; to: string }
  | { kind: 'all'; id: string; to: string };

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Wrap the matched part of `text` in <mark>. */
const Highlight = ({ text, query }: { text: string; query: string }) => {
  if (!query) return <>{text}</>;
  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, 'ig'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <Box
            key={i}
            component="mark"
            sx={{
              bgcolor: 'transparent',
              color: 'primary.main',
              fontWeight: 700,
            }}
          >
            {part}
          </Box>
        ) : (
          part
        ),
      )}
    </>
  );
};

const Kbd = ({ children }: { children: React.ReactNode }) => (
  <Box
    component="kbd"
    sx={{
      px: 0.75,
      py: 0.25,
      minWidth: 22,
      textAlign: 'center',
      fontFamily: 'inherit',
      fontSize: 12,
      lineHeight: 1.4,
      borderRadius: 1,
      border: 1,
      borderColor: 'divider',
      bgcolor: 'background.paper',
      color: 'text.secondary',
    }}
  >
    {children}
  </Box>
);

const GroupLabel = ({ children }: { children: React.ReactNode }) => (
  <Typography
    variant="caption"
    component="div"
    role="presentation"
    sx={{ ...eyebrowSx, color: 'text.secondary', px: 1.5, pt: 2, pb: 1 }}
  >
    {children}
  </Typography>
);

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  /** Categories offered before the reader types. */
  suggestions?: APP.ICategory[];
}

/**
 * Quick search over topics and categories. ↑/↓ moves, Enter opens, and
 * Enter with nothing selected opens the full results on the topics page.
 */
export const SearchDialog = ({
  open,
  onClose,
  suggestions = [],
}: SearchDialogProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useLocalStorage(RECENT_KEY, []) as [
    string[],
    (value: string[]) => void,
  ];

  // Start fresh the next time the dialog opens.
  const close = () => {
    setInput('');
    setQuery('');
    setActive(-1);
    onClose();
  };

  useEffect(() => {
    const timer = setTimeout(() => setQuery(input.trim()), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [input]);

  const searching = query.length >= MIN_LENGTH;
  const { currentData, isFetching } = useSearchSystem(
    // The URL builder inserts values as they are.
    { searchKey: encodeURIComponent(query) },
    { skip: !open || !searching },
  );
  const results = searching ? currentData?.data : undefined;

  const items = useMemo<Item[]>(() => {
    if (!results) return [];
    return [
      ...(results.categories ?? []).map((c) => ({
        kind: 'category' as const,
        id: `c-${c.id}`,
        label: c.name,
        to: categoryLink(c.slug),
      })),
      ...(results.topics ?? []).map((topic) => ({
        kind: 'topic' as const,
        id: `t-${topic.id}`,
        topic,
        to: topicLink(topic.slug),
      })),
      {
        kind: 'all' as const,
        id: 'all',
        to: `${toLink(PageRoutes.Topics)}?q=${encodeURIComponent(query)}`,
      },
    ];
  }, [results, query]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (active < 0) return;
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const remember = (term: string) => {
    if (term.length < MIN_LENGTH) return;
    setRecent(
      [
        term,
        ...recent.filter((r) => r.toLowerCase() !== term.toLowerCase()),
      ].slice(0, MAX_RECENT),
    );
  };

  const go = (to: string) => {
    remember(input.trim());
    close();
    navigate(to);
  };

  const searchAll = () => {
    const term = input.trim();
    if (term.length < MIN_LENGTH) return;
    go(`${toLink(PageRoutes.Topics)}?q=${encodeURIComponent(term)}`);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' && items.length) {
      event.preventDefault();
      setActive((i) => (i + 1) % items.length);
    } else if (event.key === 'ArrowUp' && items.length) {
      event.preventDefault();
      setActive((i) => (i <= 0 ? items.length - 1 : i - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (active >= 0 && items[active]) go(items[active].to);
      else searchAll();
    }
  };

  const optionProps = (item: Item, index: number, sx = {}) => ({
    id: `${listId}-${item.id}`,
    role: 'option',
    'aria-selected': index === active,
    'data-index': index,
    onClick: () => go(item.to),
    onMouseMove: () => setActive(index),
    sx: {
      display: 'flex',
      alignItems: 'center',
      gap: 1.5,
      px: 1.5,
      py: 1,
      minHeight: 48,
      borderRadius: 2,
      cursor: 'pointer',
      bgcolor: index === active ? 'action.selected' : 'transparent',
      ...sx,
    },
  });

  const categories = items.filter(
    (i): i is Extract<Item, { kind: 'category' }> => i.kind === 'category',
  );
  const topics = items.filter(
    (i): i is Extract<Item, { kind: 'topic' }> => i.kind === 'topic',
  );
  const allIndex = items.length - 1;
  const noResults =
    searching && results && categories.length === 0 && topics.length === 0;
  const loading = searching && !results && isFetching;
  const showEmptyState = !searching;

  return (
    <Dialog
      open={open}
      onClose={close}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="sm"
      aria-label={t('searchBox.placeholder')}
      slotProps={{
        transition: { onEntered: () => inputRef.current?.focus() },
      }}
      sx={{
        '& .MuiDialog-container': { alignItems: { sm: 'flex-start' } },
        '& .MuiDialog-paper': {
          mt: { sm: '10vh' },
          borderRadius: { sm: 3 },
          maxHeight: { sm: '75vh' },
        },
      }}
    >
      {/* Input row */}
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          gap: 1,
          px: 2,
          minHeight: 64,
          borderBottom: 1,
          borderColor: 'divider',
          flexShrink: 0,
        }}
      >
        {isFetching ? (
          <CircularProgress size={22} sx={{ mx: '1px' }} />
        ) : (
          <SearchIcon sx={{ color: 'text.secondary' }} />
        )}
        <InputBase
          inputRef={inputRef}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setActive(-1);
          }}
          onKeyDown={onKeyDown}
          placeholder={t('searchBox.placeholder')}
          autoFocus
          fullWidth
          inputProps={{
            role: 'combobox',
            'aria-label': t('searchBox.placeholder'),
            'aria-expanded': items.length > 0,
            'aria-controls': listId,
            'aria-autocomplete': 'list',
            'aria-activedescendant':
              active >= 0 && items[active]
                ? `${listId}-${items[active].id}`
                : undefined,
            enterKeyHint: 'search',
            autoComplete: 'off',
            spellCheck: false,
          }}
          sx={{ fontSize: '1.0625rem', '& input': { py: 1.5 } }}
        />
        {input && (
          <IconButton
            aria-label={t('topicsPage.clearSearch')}
            onClick={() => {
              setInput('');
              inputRef.current?.focus();
            }}
            size="small"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
        {fullScreen ? (
          <Button onClick={close} sx={{ flexShrink: 0 }}>
            {t('searchBox.cancel')}
          </Button>
        ) : (
          <ButtonKbd onClick={close} label={t('searchBox.close')} />
        )}
      </Stack>

      {/* Results */}
      <Box
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label={t('searchBox.results')}
        sx={{ overflowY: 'auto', px: 1, pb: 1, flex: 1 }}
      >
        {showEmptyState && (
          <Box sx={{ px: 1.5, py: 2 }}>
            {recent.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Stack
                  direction="row"
                  sx={{ alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <Typography
                    variant="caption"
                    sx={{ ...eyebrowSx, color: 'text.secondary' }}
                  >
                    {t('searchBox.recent')}
                  </Typography>
                  <Button size="small" onClick={() => setRecent([])}>
                    {t('searchBox.clearRecent')}
                  </Button>
                </Stack>
                <Stack sx={{ mt: 0.5 }}>
                  {recent.map((term) => (
                    <Box
                      key={term}
                      component="button"
                      type="button"
                      onClick={() => {
                        setInput(term);
                        inputRef.current?.focus();
                      }}
                      sx={{
                        all: 'unset',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 1,
                        mx: -1,
                        minHeight: 44,
                        borderRadius: 2,
                        cursor: 'pointer',
                        '&:hover, &:focus-visible': { bgcolor: 'action.hover' },
                      }}
                    >
                      <HistoryIcon
                        fontSize="small"
                        sx={{ color: 'text.secondary' }}
                      />
                      <Typography noWrap>{term}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            )}
            {suggestions.length > 0 && (
              <>
                <Typography
                  variant="caption"
                  component="div"
                  sx={{ ...eyebrowSx, color: 'text.secondary', mb: 1.5 }}
                >
                  {t('searchBox.browse')}
                </Typography>
                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                  {suggestions.map((c) => (
                    <Chip
                      key={c.slug}
                      label={c.name}
                      variant="outlined"
                      clickable
                      onClick={() => go(categoryLink(c.slug))}
                      sx={{ height: 36, borderRadius: 5 }}
                    />
                  ))}
                </Stack>
              </>
            )}
            {recent.length === 0 && suggestions.length === 0 && (
              <Typography sx={{ color: 'text.secondary', textAlign: 'center' }}>
                {t('searchBox.minChars')}
              </Typography>
            )}
          </Box>
        )}

        {loading && (
          <Box sx={{ py: 6, textAlign: 'center', color: 'text.secondary' }}>
            <CircularProgress size={28} />
          </Box>
        )}

        {noResults && (
          <Stack
            spacing={1}
            sx={{ alignItems: 'center', textAlign: 'center', py: 5, px: 2 }}
          >
            <NoResultsIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
            <Typography sx={{ fontWeight: 600 }}>
              {t('searchBox.noResults', { query })}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t('searchBox.noResultsHint')}
            </Typography>
          </Stack>
        )}

        {results && !noResults && (
          <>
            {categories.length > 0 && (
              <>
                <GroupLabel>{t('topicsPage.categories')}</GroupLabel>
                {categories.map((item) => (
                  <Box
                    key={item.id}
                    {...optionProps(item, items.indexOf(item))}
                  >
                    <CategoryIcon sx={{ color: 'text.secondary' }} />
                    <Typography noWrap>
                      <Highlight text={item.label} query={query} />
                    </Typography>
                  </Box>
                ))}
              </>
            )}
            {topics.length > 0 && (
              <>
                <GroupLabel>{t('topics')}</GroupLabel>
                {topics.map((item) => {
                  const { topic } = item;
                  return (
                    <Box
                      key={item.id}
                      {...optionProps(item, items.indexOf(item))}
                    >
                      <Box
                        component="img"
                        src={toAssetPath(topic.coverImage)}
                        alt=""
                        loading="lazy"
                        sx={{
                          width: 56,
                          height: 42,
                          flexShrink: 0,
                          borderRadius: 1,
                          objectFit: 'cover',
                          bgcolor: 'grey.100',
                        }}
                      />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ fontWeight: 500, ...clamp(1) }}>
                          <Highlight text={topic.title} query={query} />
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: 'text.secondary', ...clamp(1) }}
                        >
                          {formatDate(topic.updatedAt)}
                          {topic.content ? ` · ${topic.content}` : ''}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </>
            )}
          </>
        )}

        {results && (
          <Box
            {...optionProps(items[allIndex], allIndex, {
              mt: 1,
              color: 'primary.main',
              justifyContent: 'space-between',
            })}
          >
            <Typography sx={{ fontWeight: 600, ...clamp(1) }}>
              {t('searchBox.seeAll', { query })}
            </Typography>
            <ArrowForward fontSize="small" />
          </Box>
        )}
      </Box>

      {/* Keyboard hints, for keyboards */}
      {!fullScreen && (
        <Stack
          direction="row"
          spacing={2.5}
          sx={{
            px: 2,
            py: 1.25,
            borderTop: 1,
            borderColor: 'divider',
            bgcolor: 'grey.50',
            color: 'text.secondary',
            typography: 'caption',
            flexShrink: 0,
          }}
        >
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            <span>{t('searchBox.hintNavigate')}</span>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <Kbd>↵</Kbd>
            <span>{t('searchBox.hintOpen')}</span>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <Kbd>Esc</Kbd>
            <span>{t('searchBox.hintClose')}</span>
          </Stack>
        </Stack>
      )}
    </Dialog>
  );
};

const ButtonKbd = ({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) => (
  <Box
    component="button"
    type="button"
    onClick={onClick}
    aria-label={label}
    sx={{ all: 'unset', cursor: 'pointer', display: 'flex', flexShrink: 0 }}
  >
    <Kbd>Esc</Kbd>
  </Box>
);
