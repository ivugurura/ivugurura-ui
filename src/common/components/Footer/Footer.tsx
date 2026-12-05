import type { ReactNode } from 'react';

import {
  Android as AndroidIcon,
  ExpandMore as ExpandMoreIcon,
  KeyboardArrowUp as ArrowUpIcon,
  MailOutline as MailIcon,
} from '@mui/icons-material';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  IconButton,
  Link as MuiLink,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import {
  PLAY_STORE_URL,
  socialMedias,
  toLink,
} from '../../../helpers/utils/constants';
import { categoryLink } from '../../../helpers/utils/topics';
import { PageRoutes } from '../../../RoutesConstants';
import { Copyright } from '../Copyright';
import { eyebrowSx, navyGradient, onDark } from '../sections';

const CONTACT_EMAIL = 'abagorozi@yahoo.com';
const line = 'rgba(255, 255, 255, 0.12)';

const linkSx = {
  color: onDark.text,
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 32,
  '&:hover': { color: 'common.white' },
} as const;

interface FooterLink {
  label: string;
  to?: string;
  href?: string;
}

interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

const LinkList = ({ links }: { links: FooterLink[] }) => (
  <Stack component="ul" spacing={0.5} sx={{ m: 0, p: 0, listStyle: 'none' }}>
    {links.map(({ label, to, href }) => (
      <li key={label}>
        {to ? (
          <MuiLink component={Link} to={to} underline="hover" sx={linkSx}>
            {label}
          </MuiLink>
        ) : (
          <MuiLink href={href} underline="hover" sx={linkSx}>
            {label}
          </MuiLink>
        )}
      </li>
    ))}
  </Stack>
);

const ColumnTitle = ({ children }: { children: ReactNode }) => (
  <Typography
    variant="body2"
    component="h2"
    sx={{ ...eyebrowSx, color: 'common.white', mb: 1.5 }}
  >
    {children}
  </Typography>
);

/** Phones: one collapsible section per column, so the footer stays short. */
const ColumnsAccordion = ({ columns }: { columns: FooterColumn[] }) => (
  <Box sx={{ borderTop: `1px solid ${line}` }}>
    {columns.map(({ id, title, links }) => (
      <Accordion
        key={id}
        disableGutters
        elevation={0}
        square
        sx={{
          bgcolor: 'transparent',
          color: 'inherit',
          borderBottom: `1px solid ${line}`,
          '&::before': { display: 'none' },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ color: onDark.text }} />}
          sx={{ px: 0, minHeight: 52 }}
        >
          <Typography
            variant="body2"
            component="h2"
            sx={{ ...eyebrowSx, color: 'common.white' }}
          >
            {title}
          </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ px: 0, pt: 0, pb: 2 }}>
          <LinkList links={links} />
        </AccordionDetails>
      </Accordion>
    ))}
  </Box>
);

interface MainFooterProps {
  navCategories?: APP.ICategory[];
}

export const MainFooter = ({ navCategories = [] }: MainFooterProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isPhone = useMediaQuery(theme.breakpoints.down('sm'));

  const columns: FooterColumn[] = [
    ...navCategories
      .filter((category) => category.categories?.length)
      .map((category) => ({
        id: category.slug,
        title: category.name,
        links: (category.categories ?? []).map((sub) => ({
          label: sub.name,
          to: categoryLink(sub.slug),
        })),
      })),
    {
      id: 'explore',
      title: t('footer.explore'),
      links: [
        { label: t('topics'), to: toLink(PageRoutes.Topics) },
        { label: t('library.menuTitle'), to: toLink(PageRoutes.Library) },
        { label: t('audios'), to: toLink(PageRoutes.Audios) },
      ],
    },
  ];

  return (
    <Box
      component="footer"
      sx={{ color: 'common.white', background: navyGradient(theme) }}
    >
      <Container maxWidth="lg" sx={{ pt: { xs: 5, md: 8 }, pb: 3 }}>
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 4, md: 6 },
            gridTemplateColumns: { xs: '1fr', md: 'minmax(240px, 1fr) 2fr' },
          }}
        >
          {/* Brand, social links, contact and the app */}
          <Box>
            <Typography
              component={Link}
              to={toLink()}
              variant="h5"
              sx={{
                color: 'inherit',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {t('logo')}
            </Typography>
            <Typography sx={{ color: onDark.text, mt: 1, maxWidth: 320 }}>
              {t('title')} · {t('subtitle')}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              {socialMedias.map(({ name, url, icon: Icon }) => (
                <IconButton
                  key={name}
                  component="a"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('followUs')} ${name}`}
                  title={name}
                  sx={{
                    width: 40,
                    height: 40,
                    color: 'common.white',
                    bgcolor: onDark.surface,
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.16)' },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>

            <MuiLink
              href={`mailto:${CONTACT_EMAIL}`}
              underline="hover"
              sx={{ ...linkSx, gap: 1, mt: 2.5, wordBreak: 'break-all' }}
            >
              <MailIcon fontSize="small" />
              {CONTACT_EMAIL}
            </MuiLink>

            <Box sx={{ mt: 2.5 }}>
              <Button
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                startIcon={<AndroidIcon />}
                sx={{
                  color: 'common.white',
                  borderColor: onDark.border,
                  borderRadius: 5,
                  '&:hover': {
                    borderColor: 'common.white',
                    bgcolor: onDark.surface,
                  },
                }}
              >
                {t('footer.getApp')}
              </Button>
            </Box>
          </Box>

          {/* Link columns */}
          {isPhone ? (
            <ColumnsAccordion columns={columns} />
          ) : (
            <Box
              component="nav"
              aria-label={t('footer.explore')}
              sx={{
                display: 'grid',
                gap: 4,
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              }}
            >
              {columns.map(({ id, title, links }) => (
                <Box key={id}>
                  <ColumnTitle>{title}</ColumnTitle>
                  <LinkList links={links} />
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* Bottom bar */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 1.5, sm: 3 }}
          sx={{
            mt: { xs: 4, md: 6 },
            pt: 3,
            borderTop: `1px solid ${line}`,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Copyright
            privacy={false}
            sx={{ color: onDark.text, textAlign: { xs: 'center', sm: 'left' } }}
          />
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <MuiLink
              component={Link}
              to="/privacy-policy"
              underline="hover"
              variant="body2"
              sx={linkSx}
            >
              {t('footer.privacy')}
            </MuiLink>
            <Button
              size="small"
              endIcon={<ArrowUpIcon />}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              sx={{
                color: onDark.text,
                '&:hover': { color: 'common.white', bgcolor: onDark.hover },
              }}
            >
              {t('footer.backToTop')}
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};
