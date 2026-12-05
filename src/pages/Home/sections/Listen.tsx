import { useMemo, useState } from 'react';

import { ArrowOutward } from '@mui/icons-material';
import {
  Box,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';

import { RadioEmbed, useRadioSiteUrl } from '../../../common/components/Radio';
import { RRVAudioPlayer } from '../../../common/components/RRVAudioPlayer/RRVAudioPlayer';
import {
  Section,
  onDark,
  SECTION_IDS,
} from '../../../common/components/sections';
import { actions, initials, type QueryHook } from '../../../redux/actions';

interface ListenProps {
  audioCount?: number;
}

/** Live radio card beside a player with the latest audios. */
export const Listen = ({ audioCount = 2 }: ListenProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { t } = useTranslation();
  const radioSiteUrl = useRadioSiteUrl();
  const useListAudios = actions.useListAudiosQuery as QueryHook<
    APP.IAudio[],
    { page: number; pageSize: number }
  >;
  const { data } = useListAudios({ page: 1, pageSize: audioCount });
  const { data: audios } = data || initials.dataArr<APP.IAudio>();
  const currentAudio = useMemo(() => {
    if (audios?.length > 0) {
      const index = selectedIndex < audios.length ? selectedIndex : 0;
      return { index, audio: audios[index] };
    }
    return { index: -1, audio: null };
  }, [audios, selectedIndex]);

  return (
    <Section
      id={SECTION_IDS.radio}
      tone="default"
      eyebrow={t('logoTitle')}
      title={t('listenRadio')}
    >
      <Grid container spacing={{ xs: 3, md: 4 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack
            spacing={2.5}
            sx={({ palette }) => ({
              height: '100%',
              p: { xs: 2.5, md: 3 },
              borderRadius: 3,
              color: 'common.white',
              background: `linear-gradient(160deg, ${palette.navyLight}, ${palette.navy})`,
              boxShadow: 3,
            })}
          >
            <Box>
              <Stack
                direction="row"
                spacing={1}
                sx={{
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{ color: 'inherit', fontWeight: 600, mb: 1 }}
                >
                  {t('radio')}
                </Typography>
                <Tooltip title={t('listenRadio')}>
                  <IconButton
                    component="a"
                    href={radioSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('listenRadio')}
                    size="small"
                    sx={{
                      mt: -0.5,
                      mr: -0.5,
                      color: onDark.text,
                      '&:hover': {
                        color: 'common.white',
                        bgcolor: onDark.surface,
                      },
                    }}
                  >
                    <ArrowOutward fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
              <Typography
                variant="body1"
                sx={{ color: onDark.text, lineHeight: 1.6 }}
              >
                {t('radioMsg')}
              </Typography>
            </Box>
            <Box
              sx={{
                mt: 'auto',
                borderRadius: 2,
                overflow: 'hidden',
                bgcolor: 'rgba(255, 255, 255, 0.04)',
                boxShadow: `inset 0 0 0 1px ${onDark.surface}`,
              }}
            >
              <RadioEmbed theme="dark" />
            </Box>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Stack spacing={2} sx={{ height: '100%' }}>
            <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
              {t('latestAudio')}
            </Typography>
            <RRVAudioPlayer
              audios={audios}
              currentAudio={currentAudio}
              setCurrentAudio={({ index }) => setSelectedIndex(index)}
              displayList
              displayMore
            />
          </Stack>
        </Grid>
      </Grid>
    </Section>
  );
};
