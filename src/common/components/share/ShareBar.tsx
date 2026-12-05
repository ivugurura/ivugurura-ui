import {
  Facebook as FacebookIcon,
  IosShare as ShareIcon,
  LinkRounded as LinkIcon,
  WhatsApp as WhatsAppIcon,
  X as XIcon,
} from '@mui/icons-material';
import { Button, IconButton, Stack, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { notifier } from '../../../helpers/utils/constants';
import { onDark } from '../sections';

export type ShareChannel = 'native' | 'whatsapp' | 'facebook' | 'x' | 'copy';

export const canNativeShare = () =>
  typeof navigator !== 'undefined' && typeof navigator.share === 'function';

/** Touch devices, where the system share sheet is the expected way to share. */
export const prefersNativeShare = () =>
  canNativeShare() &&
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: coarse)').matches;

const networks = (url: string, title: string) => {
  const u = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  return [
    {
      channel: 'whatsapp' as const,
      name: 'WhatsApp',
      icon: <WhatsAppIcon />,
      href: `https://wa.me/?text=${text}%20${u}`,
    },
    {
      channel: 'facebook' as const,
      name: 'Facebook',
      icon: <FacebookIcon />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      channel: 'x' as const,
      name: 'X',
      icon: <XIcon fontSize="small" />,
      href: `https://twitter.com/intent/tweet?url=${u}&text=${text}`,
    },
  ];
};

/** Open the system share sheet. Cancelling it rejects: nothing to do. */
export const nativeShare = (title: string, url: string) =>
  navigator.share({ title, url }).catch(() => undefined);

interface ShareBarProps {
  url: string;
  title: string;
  /** Light icons for navy backgrounds. */
  dark?: boolean;
  /** Show a "Share" button for the system share sheet when available. */
  native?: boolean;
  /** Called with the channel the reader picked (e.g. to count shares). */
  onShare?: (channel: ShareChannel) => void;
}

/** WhatsApp, Facebook, X and copy link, plus the system share sheet. */
export const ShareBar = ({
  url,
  title,
  dark = false,
  native = true,
  onShare,
}: ShareBarProps) => {
  const { t } = useTranslation();

  const copy = async () => {
    onShare?.('copy');
    try {
      await navigator.clipboard.writeText(url);
      notifier.success(t('shareBar.linkCopied'));
    } catch {
      window.prompt(t('shareBar.copyLink'), url);
    }
  };

  const iconSx = dark
    ? {
        color: 'common.white',
        bgcolor: onDark.surface,
        '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.16)' },
      }
    : {
        color: 'text.secondary',
        border: 1,
        borderColor: 'divider',
        '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
      };

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 1 }}
    >
      {native && canNativeShare() && (
        <Button
          onClick={() => {
            onShare?.('native');
            void nativeShare(title, url);
          }}
          startIcon={<ShareIcon />}
          variant={dark ? 'outlined' : 'contained'}
          sx={[
            { minHeight: 40, borderRadius: 5, px: 2 },
            dark && {
              color: 'common.white',
              borderColor: onDark.border,
              '&:hover': { borderColor: 'common.white' },
            },
          ]}
        >
          {t('shareBar.share')}
        </Button>
      )}
      {networks(url, title).map(({ channel, name, icon, href }) => (
        <Tooltip key={name} title={name}>
          <IconButton
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onShare?.(channel)}
            aria-label={t('shareBar.shareOn', { network: name })}
            sx={{ width: 40, height: 40, ...iconSx }}
          >
            {icon}
          </IconButton>
        </Tooltip>
      ))}
      <Tooltip title={t('shareBar.copyLink')}>
        <IconButton
          onClick={() => void copy()}
          aria-label={t('shareBar.copyLink')}
          sx={{ width: 40, height: 40, ...iconSx }}
        >
          <LinkIcon />
        </IconButton>
      </Tooltip>
    </Stack>
  );
};
