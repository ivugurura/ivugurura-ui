import {
  Facebook as FacebookIcon,
  IosShare as ShareIcon,
  LinkRounded as LinkIcon,
  WhatsApp as WhatsAppIcon,
  X as XIcon,
} from '@mui/icons-material';
import { Button, IconButton, Stack, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { onDark } from '../../../common/components/sections';
import { notifier } from '../../../helpers/utils/constants';

interface ShareBarProps {
  url: string;
  title: string;
  /** Light icons for the navy header. */
  dark?: boolean;
}

const canNativeShare = () =>
  typeof navigator !== 'undefined' && typeof navigator.share === 'function';

const networks = (url: string, title: string) => {
  const u = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  return [
    {
      name: 'WhatsApp',
      icon: <WhatsAppIcon />,
      href: `https://wa.me/?text=${text}%20${u}`,
    },
    {
      name: 'Facebook',
      icon: <FacebookIcon />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      name: 'X',
      icon: <XIcon fontSize="small" />,
      href: `https://twitter.com/intent/tweet?url=${u}&text=${text}`,
    },
  ];
};

/**
 * WhatsApp, Facebook, X and copy link. On devices with a share sheet
 * (most phones) a "Share" button opens it first.
 */
export const ShareBar = ({ url, title, dark = false }: ShareBarProps) => {
  const { t } = useTranslation();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      notifier.success(t('topicPage.linkCopied'));
    } catch {
      window.prompt(t('topicPage.copyLink'), url);
    }
  };

  const nativeShare = () => {
    // Cancelling the sheet rejects; nothing to do.
    navigator.share({ title, url }).catch(() => undefined);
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
      {canNativeShare() && (
        <Button
          onClick={nativeShare}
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
          {t('topicPage.share')}
        </Button>
      )}
      {networks(url, title).map(({ name, icon, href }) => (
        <Tooltip key={name} title={name}>
          <IconButton
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('topicPage.shareOn', { network: name })}
            sx={{ width: 40, height: 40, ...iconSx }}
          >
            {icon}
          </IconButton>
        </Tooltip>
      ))}
      <Tooltip title={t('topicPage.copyLink')}>
        <IconButton
          onClick={() => void copy()}
          aria-label={t('topicPage.copyLink')}
          sx={{ width: 40, height: 40, ...iconSx }}
        >
          <LinkIcon />
        </IconButton>
      </Tooltip>
    </Stack>
  );
};
