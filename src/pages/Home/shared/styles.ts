import type { Theme } from '@mui/material';
import moment from 'moment';

/** Ids of the sections the hero buttons scroll to. */
export const SECTION_IDS = {
  radio: 'radio',
  videos: 'videos',
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

export const scrollToSection = (id: SectionId) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/** Text and surface colors used on the navy and blue backgrounds. */
export const onDark = {
  text: 'rgba(255, 255, 255, 0.75)',
  surface: 'rgba(255, 255, 255, 0.08)',
  hover: 'rgba(255, 255, 255, 0.06)',
  border: 'rgba(255, 255, 255, 0.5)',
} as const;

export const navyGradient = ({ palette }: Theme) =>
  `radial-gradient(120% 90% at 15% 0%, ${palette.navyLight} 0%, ${palette.navy} 60%)`;

export const eyebrowSx = {
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
} as const;

export const outlinedOnDarkSx = {
  color: 'common.white',
  borderColor: onDark.border,
  '&:hover': { borderColor: 'common.white', bgcolor: onDark.surface },
} as const;

/** Truncate text to a number of lines with an ellipsis. */
export const clamp = (lines: number) =>
  ({
    display: '-webkit-box',
    WebkitLineClamp: lines,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  }) as const;

export const formatDate = (date: string | Date) =>
  moment(date).format('DD MMM YYYY');
