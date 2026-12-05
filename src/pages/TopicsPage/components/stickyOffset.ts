import type { Theme } from '@mui/material';

type StyleValue = number | string | Styles;
interface Styles {
  [key: string]: StyleValue;
}

/**
 * `theme.mixins.toolbar` with every `minHeight` turned into `top`, so an
 * element sticks right under the sticky navbar at each breakpoint and
 * orientation. `extra` adds space (e.g. the navbar's 1px border or a gap).
 */
export const belowNavbar = (theme: Theme, extra = 0): Styles => {
  const convert = (styles: Styles): Styles =>
    Object.fromEntries(
      Object.entries(styles).map(([key, value]): [string, StyleValue] => {
        if (key === 'minHeight' && typeof value === 'number') {
          return ['top', value + extra];
        }
        if (value && typeof value === 'object') return [key, convert(value)];
        return [key, value];
      }),
    );
  return convert(theme.mixins.toolbar as Styles);
};
