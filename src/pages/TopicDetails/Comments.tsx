import React, { useEffect, useState } from 'react';

import { Send as SendIcon } from '@mui/icons-material';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Grid,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import moment from 'moment';
import { useTranslation } from 'react-i18next';

import {
  actions,
  initials,
  type MutationHook,
  type QueryHook,
} from '../../redux/actions';

interface CommentForm {
  names: string;
  email: string;
  website: string;
  content: string;
}
type FieldName = keyof CommentForm;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: CommentForm = { names: '', email: '', website: '', content: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AVATAR_COLORS = ['#3a6073', '#6d4c41', '#00897b', '#5e35b1', '#c0ca33'];

const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

const colorOf = (name: string) =>
  AVATAR_COLORS[
    [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) %
      AVATAR_COLORS.length
  ];

const When = ({ date }: { date: string }) => (
  <Typography
    component="time"
    dateTime={date}
    title={moment(date).format('DD MMM YYYY, HH:mm')}
    variant="body2"
    sx={{ color: 'text.secondary' }}
  >
    {moment(date).fromNow()}
  </Typography>
);

const CommentBody = ({
  avatar,
  name,
  date,
  content,
}: {
  avatar: React.ReactNode;
  name: string;
  date: string;
  content: string;
}) => (
  <Stack direction="row" spacing={{ xs: 1.5, sm: 2 }}>
    {avatar}
    <Box sx={{ minWidth: 0, flex: 1 }}>
      <Stack
        direction="row"
        sx={{ alignItems: 'baseline', flexWrap: 'wrap', columnGap: 1 }}
      >
        <Typography sx={{ fontWeight: 600 }}>{name}</Typography>
        <When date={date} />
      </Stack>
      <Typography
        sx={{
          mt: 0.5,
          lineHeight: 1.7,
          whiteSpace: 'pre-line',
          overflowWrap: 'anywhere',
        }}
      >
        {content}
      </Typography>
    </Box>
  </Stack>
);

const CommentItem = ({ comment }: { comment: APP.IComment }) => {
  const { t } = useTranslation();
  return (
    <Box component="li" sx={{ listStyle: 'none' }}>
      <CommentBody
        avatar={
          <Avatar
            sx={{ bgcolor: colorOf(comment.names), width: 40, height: 40 }}
          >
            {initialsOf(comment.names)}
          </Avatar>
        }
        name={comment.names}
        date={comment.createdAt}
        content={comment.content}
      />
      {comment.replies.length > 0 && (
        <Stack
          spacing={2}
          sx={{
            mt: 2,
            ml: { xs: 2.5, sm: 7 },
            pl: { xs: 1.5, sm: 2 },
            borderLeft: 2,
            borderColor: 'primary.light',
          }}
        >
          {comment.replies.map((reply) => (
            <CommentBody
              key={reply.id}
              avatar={
                <Avatar
                  sx={{ bgcolor: 'navy', width: 32, height: 32, fontSize: 14 }}
                >
                  {t('logo')[0]}
                </Avatar>
              }
              name={t('logo')}
              date={reply.createdAt}
              content={reply.content}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
};

const validate = (form: CommentForm, t: (key: string) => string): Errors => {
  const errors: Errors = {};
  if (!form.names.trim()) errors.names = t('topicPage.required');
  if (!form.email.trim()) errors.email = t('topicPage.required');
  else if (!EMAIL_RE.test(form.email.trim()))
    errors.email = t('topicPage.invalidEmail');
  if (!form.content.trim()) errors.content = t('topicPage.required');
  return errors;
};

const CommentFormCard = ({ slug }: { slug: string }) => {
  const { t } = useTranslation();
  const [form, setForm] = useState<CommentForm>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );
  const [sent, setSent] = useState(false);
  const useAddComment = actions.useAddCommentTopicMutation as MutationHook<
    unknown,
    CommentForm & { slug: string }
  >;
  const [save, saveRes] = useAddComment();

  const errors = validate(form, t);
  const showError = (name: FieldName) =>
    touched[name] ? errors[name] : undefined;

  useEffect(() => {
    if (saveRes.isSuccess) {
      setForm(EMPTY);
      setTouched({});
      setSent(true);
      saveRes.reset();
    }
  }, [saveRes]);

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setTouched({ names: true, email: true, content: true });
    if (Object.keys(errors).length > 0) return;
    setSent(false);
    save({
      names: form.names.trim(),
      email: form.email.trim(),
      website: form.website.trim(),
      content: form.content.trim(),
      slug,
    });
  };

  const field = (
    name: FieldName,
    props: React.ComponentProps<typeof TextField> = {},
  ) => (
    <TextField
      name={name}
      value={form[name]}
      onChange={(e) => {
        setForm((prev) => ({ ...prev, [name]: e.target.value }));
        if (sent) setSent(false);
      }}
      onBlur={() => setTouched((prev) => ({ ...prev, [name]: true }))}
      error={Boolean(showError(name))}
      helperText={showError(name) ?? ' '}
      fullWidth
      {...props}
    />
  );

  return (
    <Paper
      component="form"
      variant="outlined"
      noValidate
      onSubmit={onSubmit}
      sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 3, bgcolor: 'grey.50' }}
    >
      <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
        {t('leaveComment')}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        {t('notEmailPublish')}
      </Typography>
      {sent && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSent(false)}>
          {t('topicPage.commentPending')}
        </Alert>
      )}
      <Grid container columnSpacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          {field('names', {
            label: t('fields.names'),
            required: true,
            autoComplete: 'name',
          })}
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          {field('email', {
            label: t('fields.email'),
            required: true,
            type: 'email',
            autoComplete: 'email',
          })}
        </Grid>
        <Grid size={12}>
          {field('website', {
            label: `${t('fields.website')} (${t('topicPage.optional')})`,
            type: 'url',
            autoComplete: 'url',
          })}
        </Grid>
        <Grid size={12}>
          {field('content', {
            label: t('fields.commentBody'),
            required: true,
            multiline: true,
            minRows: 4,
          })}
        </Grid>
      </Grid>
      <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
        <Button
          type="submit"
          variant="contained"
          endIcon={<SendIcon />}
          disabled={saveRes.isLoading}
          sx={{ minHeight: 44, px: 3, width: { xs: '100%', sm: 'auto' } }}
        >
          {t(saveRes.isLoading ? 'actions.loading' : 'actions.btnSend')}
        </Button>
      </Stack>
    </Paper>
  );
};

interface CommentsProps {
  slug: string;
}

/** Published comments with their replies, then the comment form. */
export const Comments = ({ slug }: CommentsProps) => {
  const { t } = useTranslation();
  const useViewComments = actions.useViewCommentsTopicQuery as QueryHook<
    APP.IComment[],
    { slug: string }
  >;
  const { currentData, isFetching } = useViewComments({ slug });
  const { data: comments } = currentData ?? initials.dataArr<APP.IComment>();
  const loading = isFetching && !currentData;

  return (
    <Box
      component="section"
      id="comments"
      aria-labelledby="comments-title"
      sx={{ mt: 6, pt: 4, borderTop: 1, borderColor: 'divider' }}
    >
      <Typography
        id="comments-title"
        variant="h5"
        component="h2"
        sx={{ fontWeight: 700, mb: 3 }}
      >
        {t('comments')}
        {comments.length > 0 && (
          <Box
            component="span"
            sx={{ color: 'text.secondary', fontWeight: 500, ml: 1 }}
          >
            ({comments.length})
          </Box>
        )}
      </Typography>

      {loading && (
        <Stack spacing={3} sx={{ mb: 4 }} aria-hidden>
          {[0, 1].map((i) => (
            <Stack key={i} direction="row" spacing={2}>
              <Skeleton variant="circular" width={40} height={40} />
              <Box sx={{ flex: 1 }}>
                <Skeleton width="30%" />
                <Skeleton />
                <Skeleton width="80%" />
              </Box>
            </Stack>
          ))}
        </Stack>
      )}
      {!loading && comments.length === 0 && (
        <Typography sx={{ color: 'text.secondary', mb: 3 }}>
          {t('topicPage.noComments')}
        </Typography>
      )}
      {comments.length > 0 && (
        <Stack component="ul" spacing={3.5} sx={{ p: 0, m: 0, mb: 5 }}>
          {comments.map((comment, i) => (
            <CommentItem
              key={comment.id ?? `${comment.createdAt}-${i}`}
              comment={comment}
            />
          ))}
        </Stack>
      )}

      <CommentFormCard slug={slug} />
    </Box>
  );
};
