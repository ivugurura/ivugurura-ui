import { PageRoutes } from '../../RoutesConstants';

import { MAIN_URL, toLink } from './constants';

/** In-app link to a topic. */
export const topicLink = (slug: string) => toLink(`topics/${slug}`);

/** Absolute topic URL, for sharing. */
export const topicShareUrl = (slug: string) => MAIN_URL + topicLink(slug);

/** Topics page filtered to a category (`?t=` is what every caller uses). */
export const categoryLink = (slug: string) =>
  `${toLink(PageRoutes.Topics)}?t=${slug}`;

const WORDS_PER_MINUTE = 200;

/** Minutes to read an HTML body, at least 1. */
export const readingMinutes = (html = '') => {
  const words = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};
