import type { ReactNode } from 'react';

import {
  MenuBookRounded,
  MusicNoteRounded,
  RadioRounded,
} from '@mui/icons-material';
import { alpha, Box, Grid, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

import {
  Section,
  SectionHeading,
  onDark,
} from '../../../common/components/sections';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=reformationvoice.org.reformationvoicemobileapp';

const FEATURES: { icon: ReactNode; labelKey: string }[] = [
  { icon: <RadioRounded />, labelKey: 'radio' },
  { icon: <MenuBookRounded />, labelKey: 'teachings' },
  { icon: <MusicNoteRounded />, labelKey: 'songsAndTopics' },
];

const FeatureIcon = ({
  children,
  size = 40,
}: {
  children: ReactNode;
  size?: number;
}) => (
  <Box
    sx={{
      flexShrink: 0,
      width: size,
      height: size,
      borderRadius: 2,
      display: 'grid',
      placeItems: 'center',
      color: 'common.white',
      bgcolor: 'rgba(255, 255, 255, 0.14)',
      '& svg': { fontSize: size * 0.55 },
    }}
  >
    {children}
  </Box>
);

/** Decorative phone showing the app icon and its main sections. */
const PhoneMockup = () => {
  const { t } = useTranslation();
  return (
    <Box
      aria-hidden
      sx={({ palette }) => ({
        width: 270,
        aspectRatio: '9 / 18',
        p: 1.25,
        borderRadius: '44px',
        bgcolor: '#0b1217',
        boxShadow: `0 30px 60px ${alpha(palette.navy, 0.45)}`,
        transform: 'rotate(-4deg)',
      })}
    >
      <Box
        sx={({ palette }) => ({
          position: 'relative',
          height: 1,
          borderRadius: '34px',
          overflow: 'hidden',
          px: 2.5,
          pt: 6,
          color: 'common.white',
          background: `linear-gradient(170deg, ${palette.navyLight} 0%, ${palette.navy} 70%)`,
        })}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 80,
            height: 22,
            borderRadius: 11,
            bgcolor: '#0b1217',
          }}
        />
        <Stack sx={{ alignItems: 'center', textAlign: 'center' }}>
          <Box
            component="img"
            src="/img/rrv.png"
            alt=""
            sx={{
              width: 72,
              height: 72,
              borderRadius: 4,
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
            }}
          />
          <Typography
            sx={{
              mt: 1.5,
              fontWeight: 700,
              fontSize: '1rem',
              color: 'inherit',
            }}
          >
            {t('title')}
          </Typography>
        </Stack>
        <Stack spacing={1.25} sx={{ mt: 3 }}>
          {FEATURES.map(({ icon, labelKey }) => (
            <Stack
              key={labelKey}
              direction="row"
              spacing={1.25}
              sx={{
                alignItems: 'center',
                p: 1.25,
                borderRadius: 2.5,
                bgcolor: onDark.surface,
              }}
            >
              <FeatureIcon size={32}>{icon}</FeatureIcon>
              <Typography
                noWrap
                sx={{ fontSize: '0.8rem', fontWeight: 500, color: 'inherit' }}
              >
                {t(labelKey)}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

/** Call-to-action card for the Android app. */
export const AppDownload = () => {
  const { t } = useTranslation();

  return (
    <Section tone="default">
      <Box
        sx={({ palette }) => ({
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 3,
          color: 'common.white',
          background: `linear-gradient(135deg, ${palette.primary.dark} 0%, ${palette.primary.main} 100%)`,
          boxShadow: 3,
          // Soft glows for depth.
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            borderRadius: '50%',
            pointerEvents: 'none',
            bgcolor: 'rgba(255, 255, 255, 0.07)',
          },
          '&::before': { width: 420, height: 420, top: -180, right: -120 },
          '&::after': { width: 260, height: 260, bottom: -140, left: -80 },
        })}
      >
        <Grid
          container
          sx={{ position: 'relative', zIndex: 1, alignItems: 'center' }}
        >
          <Grid size={{ xs: 12, md: 7 }} sx={{ p: { xs: 3, sm: 5, md: 7 } }}>
            <SectionHeading
              eyebrow={t('title')}
              title={t('appDownload')}
              dark
            />
            <Typography
              sx={{
                mt: 1.5,
                color: onDark.text,
                lineHeight: 1.6,
                maxWidth: 520,
              }}
            >
              {t('appDownloadText')}
            </Typography>

            <Stack component="ul" spacing={1.5} sx={{ p: 0, my: 3.5 }}>
              {FEATURES.map(({ icon, labelKey }) => (
                <Stack
                  key={labelKey}
                  component="li"
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: 'center', listStyle: 'none' }}
                >
                  <FeatureIcon>{icon}</FeatureIcon>
                  <Typography sx={{ color: 'inherit', fontWeight: 500 }}>
                    {t(labelKey)}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <Box
              component="a"
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'inline-block',
                borderRadius: 1.5,
                lineHeight: 0,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
                },
                '&:focus-visible': {
                  outline: '3px solid',
                  outlineColor: 'common.white',
                  outlineOffset: 3,
                },
              }}
            >
              <Box
                component="img"
                src="/img/android-img.svg"
                alt="Get it on Google Play"
                sx={{ height: 52, width: 'auto', display: 'block' }}
              />
            </Box>
          </Grid>

          <Grid
            size={{ md: 5 }}
            sx={{
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'center',
              alignSelf: 'flex-end',
              // Let the phone run off the bottom edge of the card.
              mb: -10,
              pt: 6,
            }}
          >
            <PhoneMockup />
          </Grid>
        </Grid>
      </Box>
    </Section>
  );
};
