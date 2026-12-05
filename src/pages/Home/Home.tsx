import { PageHelmet } from '../../common/components/wrappers';

import {
  AppDownload,
  FeaturedTopics,
  Hero,
  LatestTopics,
  Listen,
  Videos,
} from './sections';

/** Sections alternate light and dark backgrounds, top to bottom. */
export const Home = () => (
  <PageHelmet>
    <Hero />
    <FeaturedTopics />
    <Listen />
    <Videos />
    <LatestTopics />
    <AppDownload />
  </PageHelmet>
);

export default Home;
