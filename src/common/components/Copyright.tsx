import {
  Link as MuiLink,
  Typography,
  type TypographyProps,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { currentYear } from '../../helpers/utils/constants';

type CopyrightProps = TypographyProps & {
  /** Show the privacy policy link under the notice. */
  privacy?: boolean;
};

export const Copyright = ({ privacy = true, ...props }: CopyrightProps) => {
  const { t } = useTranslation();
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      &copy; 2016–{currentYear} Ivugurura n Ubugorozi. {t('footer.rights')}
      {privacy && (
        <MuiLink
          component={Link}
          to="/privacy-policy"
          color="inherit"
          underline="hover"
          sx={{ display: 'block', mt: 0.5 }}
        >
          {t('footer.privacy')}
        </MuiLink>
      )}
    </Typography>
  );
};
