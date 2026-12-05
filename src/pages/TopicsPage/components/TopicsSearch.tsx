import { useEffect, useRef, useState } from 'react';

import { Close as CloseIcon, Search as SearchIcon } from '@mui/icons-material';
import { IconButton, InputAdornment, TextField } from '@mui/material';
import { useTranslation } from 'react-i18next';

const DEBOUNCE_MS = 400;
const MIN_LENGTH = 2;

interface TopicsSearchProps {
  /** The search in the URL. */
  value: string;
  onSearch: (search: string) => void;
}

/** Searches as you type (after a pause, 2+ characters); Enter searches at once. */
export const TopicsSearch = ({ value, onSearch }: TopicsSearchProps) => {
  const { t } = useTranslation();
  const [input, setInput] = useState(value);
  const lastSent = useRef(value);

  // Follow URL changes made elsewhere (clear filters, back button).
  useEffect(() => {
    if (value !== lastSent.current) {
      lastSent.current = value;
      setInput(value);
    }
  }, [value]);

  const send = (raw: string) => {
    const search = raw.trim();
    if (search === lastSent.current) return;
    if (search && search.length < MIN_LENGTH) return;
    lastSent.current = search;
    onSearch(search);
  };

  useEffect(() => {
    const timer = setTimeout(() => send(input), DEBOUNCE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input]);

  const clear = () => {
    setInput('');
    send('');
  };

  return (
    <TextField
      type="search"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') send(input);
        if (e.key === 'Escape' && input) clear();
      }}
      placeholder={t('topicsPage.searchPlaceholder')}
      fullWidth
      autoComplete="off"
      slotProps={{
        htmlInput: {
          'aria-label': t('topicsPage.searchLabel'),
          enterKeyHint: 'search',
        },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
          endAdornment: input ? (
            <InputAdornment position="end">
              <IconButton
                aria-label={t('topicsPage.clearSearch')}
                onClick={clear}
                edge="end"
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : undefined,
        },
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          bgcolor: 'background.paper',
          borderRadius: 2,
          minHeight: 48,
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.18)',
          '& fieldset': { border: 'none' },
          '&.Mui-focused': {
            outline: '3px solid',
            outlineColor: 'primary.light',
            outlineOffset: 2,
          },
        },
        // Our own clear button replaces the browser's.
        '& input::-webkit-search-cancel-button': { display: 'none' },
      }}
    />
  );
};
