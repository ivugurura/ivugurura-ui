import { useEffect } from 'react';

import { ArticleOutlined as NotFoundIcon } from '@mui/icons-material';
import { Box, Button, Container, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';

import { ShareBar } from '../../common/components/share/ShareBar';
import { StateMessage } from '../../common/components/StateMessage';
import { PageHelmet } from '../../common/components/wrappers';
import { toLink } from '../../helpers/utils/constants';
import { topicShareUrl } from '../../helpers/utils/topics';
import { actions, type QueryHook } from '../../redux/actions';
import { PageRoutes } from '../../RoutesConstants';

import { Comments } from './Comments';
import { RelatedTopics } from './components/RelatedTopics';
import { TopicArticle, TopicArticleSkeleton } from './components/TopicArticle';
import { TopicHeader } from './components/TopicHeader';

const useViewTopic = actions.useViewTopicQuery as QueryHook<
  APP.ITopic,
  { slug: string }
>;

const TopicDetailPage = () => {
  const { t } = useTranslation();
  const { slug = '' } = useParams();
  const { currentData, isError, isFetching, refetch } = useViewTopic({
    slug,
  });
  // `currentData` is empty while another topic loads: no stale flash.
  const topic = currentData?.data;
  const failed = isError && !isFetching;
  const loading = !topic && !failed;

  // Opening a related topic starts at the top.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (failed) {
    return (
      <PageHelmet title={t('topicPage.notFoundTitle')}>
        <TopicHeader loading={false} />
        <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
          <StateMessage
            icon={<NotFoundIcon />}
            title={t('topicPage.notFoundTitle')}
            hint={t('topicPage.notFoundHint')}
            action={
              <>
                <Button
                  variant="contained"
                  component={Link}
                  to={toLink(PageRoutes.Topics)}
                >
                  {t('topicsPage.browseAll')}
                </Button>
                <Button variant="outlined" onClick={refetch}>
                  {t('topicPage.tryAgain')}
                </Button>
              </>
            }
          />
        </Container>
      </PageHelmet>
    );
  }

  return (
    <PageHelmet title={topic?.title} description={topic?.description}>
      <TopicHeader topic={topic} loading={loading} />
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 10 } }}>
        <Grid container columnSpacing={{ md: 6 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            {topic ? <TopicArticle topic={topic} /> : <TopicArticleSkeleton />}

            {topic && (
              <Box
                sx={{
                  mt: 5,
                  p: { xs: 2, sm: 2.5 },
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { sm: 'center' },
                  justifyContent: 'space-between',
                  gap: 2,
                  borderRadius: 3,
                  bgcolor: 'grey.50',
                  border: 1,
                  borderColor: 'divider',
                }}
              >
                <Box sx={{ fontWeight: 600 }}>{t('topicPage.shareTitle')}</Box>
                <ShareBar url={topicShareUrl(topic.slug)} title={topic.title} />
              </Box>
            )}

            {/* Phones and tablets: related topics come after the article. */}
            <Box sx={{ display: { md: 'none' } }}>
              <RelatedTopics
                category={topic?.category}
                loading={loading}
                variant="inline"
                limit={4}
              />
            </Box>

            {topic && <Comments slug={topic.slug} />}
          </Grid>
          <Grid
            size={{ md: 4 }}
            sx={{ display: { xs: 'none', md: 'block' }, pt: 5 }}
          >
            <RelatedTopics
              category={topic?.category}
              loading={loading}
              variant="sidebar"
            />
          </Grid>
        </Grid>
      </Container>
    </PageHelmet>
  );
};

export default TopicDetailPage;
