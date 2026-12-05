import React from 'react';

import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Typography,
  type SvgIconProps,
} from '@mui/material';
import { alpha, emphasize, styled } from '@mui/material/styles';
import { Link } from 'react-router-dom';

export interface Crumb {
  name: string;
  route?: string;
  primaryIcon?: React.ComponentType<SvgIconProps>;
  secondaryIcon?: React.ComponentType<SvgIconProps>;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

interface RRVBreadcrumbsProps {
  crumbs: Crumb[];
  /** Light text and chips for navy backgrounds. */
  dark?: boolean;
  /** Collapse the middle crumbs into "…" past this many items. */
  maxItems?: number;
}

const StyledBreadcrumb = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'dark',
})<{ dark?: boolean }>(({ theme, dark }) => {
  const backgroundColor = dark
    ? alpha(theme.palette.common.white, 0.1)
    : theme.palette.mode === 'light'
      ? theme.palette.grey[100]
      : theme.palette.grey[800];
  return {
    backgroundColor,
    height: theme.spacing(3),
    maxWidth: '100%',
    color: dark ? theme.palette.common.white : theme.palette.text.primary,
    fontWeight: theme.typography.fontWeightMedium,
    cursor: 'pointer',
    '& .MuiChip-icon': { color: 'inherit' },
    '&:hover, &:focus-visible': {
      backgroundColor: dark
        ? alpha(theme.palette.common.white, 0.18)
        : emphasize(backgroundColor, 0.06),
    },
    '&:active': {
      boxShadow: theme.shadows[1],
      backgroundColor: dark
        ? alpha(theme.palette.common.white, 0.24)
        : emphasize(backgroundColor, 0.12),
    },
  };
}) as typeof Chip & React.ComponentType<{ dark?: boolean }>;

export const RRVBreadcrumbs: React.FC<RRVBreadcrumbsProps> = ({
  crumbs = [],
  dark = false,
  maxItems = 8,
}) => (
  <Box sx={{ width: '100%', mt: dark ? 0 : 2, minWidth: 0 }}>
    <Breadcrumbs
      separator="›"
      aria-label="breadcrumb"
      maxItems={maxItems}
      itemsBeforeCollapse={1}
      itemsAfterCollapse={1}
      sx={{
        color: dark ? 'rgba(255, 255, 255, 0.6)' : undefined,
        '& .MuiBreadcrumbs-ol': { flexWrap: 'nowrap' },
        '& .MuiBreadcrumbs-li': { minWidth: 0 },
        '& .MuiBreadcrumbs-li:not(:last-of-type)': { flexShrink: 0 },
        // The collapsed "…" button.
        '& .MuiButtonBase-root:not(.MuiChip-root):not(.MuiButton-root)': dark
          ? { color: 'common.white', bgcolor: 'rgba(255, 255, 255, 0.1)' }
          : {},
      }}
    >
      {crumbs.map((crumb, index) => {
        const {
          name,
          route,
          primaryIcon: Icon,
          secondaryIcon: SecondaryIcon,
        } = crumb;
        const isLast = index === crumbs.length - 1;
        const LastComponent = crumb.onClick ? Button : Typography;
        return isLast ? (
          <Typography
            key={name}
            color={dark ? 'common.white' : 'textPrimary'}
            component={LastComponent}
            onClick={crumb.onClick}
            aria-current="page"
            noWrap
            sx={{ display: 'block', fontWeight: dark ? 500 : undefined }}
          >
            {name}
          </Typography>
        ) : (
          <StyledBreadcrumb
            key={name}
            dark={dark}
            label={name}
            component={Link}
            to={route ?? ''}
            icon={Icon ? <Icon fontSize="small" /> : undefined}
            deleteIcon={
              SecondaryIcon ? <SecondaryIcon fontSize="small" /> : undefined
            }
          />
        );
      })}
    </Breadcrumbs>
  </Box>
);
