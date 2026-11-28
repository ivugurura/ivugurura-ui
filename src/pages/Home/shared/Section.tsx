import type { ReactNode } from 'react';

import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

import { eyebrowSx, navyGradient, outlinedOnDarkSx } from './styles';

export type SectionTone = 'paper' | 'default' | 'dark';

interface SectionHeadingProps {
  eyebrow: ReactNode;
  title: ReactNode;
  dark?: boolean;
}

/** Small uppercase label above the section's h2. */
export const SectionHeading = ({
  eyebrow,
  title,
  dark = false,
}: SectionHeadingProps) => (
  <Box>
    <Typography
      variant="body2"
      component="p"
      sx={{
        ...eyebrowSx,
        color: dark ? 'primary.light' : 'primary.main',
        mb: 1,
      }}
    >
      {eyebrow}
    </Typography>
    <Typography
      variant="h3"
      component="h2"
      sx={{
        color: dark ? 'common.white' : 'text.primary',
        fontSize: { xs: '1.5rem', md: '1.75rem' },
        fontWeight: 600,
      }}
    >
      {title}
    </Typography>
  </Box>
);

/** "View all" link shown beside the heading, or under the content on phones. */
export interface SectionAction {
  label: string;
  /** In-app route. */
  to?: string;
  /** External URL, opened in a new tab. */
  href?: string;
  icon: ReactNode;
  iconPosition?: 'start' | 'end';
}

const ActionButton = ({
  action,
  dark,
  mobile,
}: {
  action: SectionAction;
  dark: boolean;
  mobile: boolean;
}) => {
  const { label, to, href, icon, iconPosition = 'end' } = action;
  const linkProps = to
    ? { component: Link, to }
    : { href, target: '_blank', rel: 'noopener noreferrer' };

  return (
    <Button
      {...linkProps}
      variant="outlined"
      fullWidth={mobile}
      {...(iconPosition === 'start' ? { startIcon: icon } : { endIcon: icon })}
      sx={{
        ...(dark ? outlinedOnDarkSx : {}),
        ...(mobile
          ? { mt: 3, display: { sm: 'none' } }
          : { flexShrink: 0, display: { xs: 'none', sm: 'inline-flex' } }),
      }}
    >
      {label}
    </Button>
  );
};

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  eyebrow?: ReactNode;
  title?: ReactNode;
  action?: SectionAction;
  children: ReactNode;
}

/** Full-width home page band with a consistent container, spacing and header. */
export const Section = ({
  id,
  tone = 'paper',
  eyebrow,
  title,
  action,
  children,
}: SectionProps) => {
  const dark = tone === 'dark';

  return (
    <Box
      component="section"
      id={id}
      sx={(theme) => ({
        color: dark ? 'common.white' : 'text.primary',
        background: dark
          ? navyGradient(theme)
          : theme.palette.background[tone === 'paper' ? 'paper' : 'default'],
      })}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
        {title && (
          <Stack
            direction="row"
            sx={{
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 2,
              mb: { xs: 3, md: 4 },
            }}
          >
            <SectionHeading eyebrow={eyebrow} title={title} dark={dark} />
            {action && (
              <ActionButton action={action} dark={dark} mobile={false} />
            )}
          </Stack>
        )}
        {children}
        {action && <ActionButton action={action} dark={dark} mobile />}
      </Container>
    </Box>
  );
};
