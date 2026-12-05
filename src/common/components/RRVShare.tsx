import React, { useState } from 'react';

import { ShareOutlined } from '@mui/icons-material';
import {
  Box,
  Button,
  IconButton,
  Popover,
  Tooltip,
  Typography,
  type Theme,
} from '@mui/material';
import { useTranslation } from 'react-i18next';

import {
  nativeShare,
  prefersNativeShare,
  ShareBar,
  type ShareChannel,
} from './share/ShareBar';

interface RRVShareProps {
  href: string;
  title: string;
  /** Show "Share" beside the icon. */
  displayText?: boolean;
  /** Icon color, e.g. white on dark lists. */
  color?: string | ((theme: Theme) => string);
  /** Called with the channel the reader picked (e.g. to count shares). */
  onShare?: (channel: ShareChannel) => void;
}

/**
 * Compact share trigger for cards and list rows. Touch devices get the
 * system share sheet; elsewhere a popover shows the share buttons.
 */
export const RRVShare: React.FC<RRVShareProps> = ({
  href = '',
  title = '',
  displayText = true,
  color,
  onShare,
}) => {
  const { t } = useTranslation();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const label = t('shareBar.share');

  const open = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersNativeShare()) {
      onShare?.('native');
      void nativeShare(title, href);
      return;
    }
    setAnchor(event.currentTarget);
  };

  const trigger = displayText ? (
    <Button
      variant="text"
      onClick={open}
      startIcon={<ShareOutlined sx={{ color }} />}
      aria-haspopup="dialog"
    >
      {label}
    </Button>
  ) : (
    <Tooltip title={label}>
      <IconButton onClick={open} aria-label={label} aria-haspopup="dialog">
        <ShareOutlined fontSize="small" sx={{ color }} />
      </IconButton>
    </Tooltip>
  );

  return (
    <>
      {trigger}
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { borderRadius: 3, mt: 0.5 } } }}
      >
        <Box sx={{ p: 2 }}>
          <Typography
            variant="body2"
            sx={{ fontWeight: 600, mb: 1.5, maxWidth: 220 }}
            noWrap
            title={title}
          >
            {label}: {title}
          </Typography>
          <ShareBar
            url={href}
            title={title}
            native={false}
            onShare={(channel) => {
              onShare?.(channel);
              if (channel !== 'copy') setAnchor(null);
            }}
          />
        </Box>
      </Popover>
    </>
  );
};
