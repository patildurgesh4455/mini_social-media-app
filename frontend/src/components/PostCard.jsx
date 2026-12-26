import React, { useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  Collapse,
  Divider,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import PostImagePreview from './PostImagePreview';
import { addCommentToPost, deletePostById, toggleLikePost } from '../api';
import { formatTimeAgo, getAvatarColor, getInitials } from '../utils';

// Single social feed post card with fixed image height, hover lift & instant updates
function PostCard({ post, currentUser, onPostUpdated, onPostDeleted, onRequireAuth }) {
  const [showComments, setShowComments] = useState(false);
  const [showLikesList, setShowLikesList] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [actionError, setActionError] = useState('');

  const likes = post.likes || [];
  const comments = post.comments || [];
  const isOwner = currentUser && currentUser.id === post.user;
  const hasLiked = currentUser
    ? likes.some((like) => like.user === currentUser.id)
    : false;

  function getLikedBySummary() {
    if (likes.length === 0) return '';
    const firstTwo = likes.slice(0, 2).map((l) => l.username);
    const remaining = likes.length - firstTwo.length;
    if (remaining > 0) {
      return `Liked by ${firstTwo.join(', ')} and ${remaining} other${remaining > 1 ? 's' : ''}`;
    }
    return `Liked by ${firstTwo.join(', ')}`;
  }

  async function handleLike() {
    if (!currentUser) {
      onRequireAuth('login');
      return;
    }
    if (isLiking) return;

    setActionError('');
    setIsLiking(true);

    const previousPost = post;
    const updatedLikes = hasLiked
      ? likes.filter((like) => like.user !== currentUser.id)
      : [...likes, { user: currentUser.id, username: currentUser.username }];
    onPostUpdated({ ...post, likes: updatedLikes });

    try {
      const serverPost = await toggleLikePost(post._id);
      onPostUpdated(serverPost);
    } catch (err) {
      onPostUpdated(previousPost);
      setActionError(err.message);
    } finally {
      setIsLiking(false);
    }
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();
    if (!currentUser) {
      onRequireAuth('login');
      return;
    }

    const trimmed = commentText.trim();
    if (!trimmed) return;

    setActionError('');
    setIsCommenting(true);
    setShowComments(true);

    try {
      const serverPost = await addCommentToPost(post._id, trimmed);
      onPostUpdated(serverPost);
      setCommentText('');
    } catch (err) {
      setActionError(err.message);
    } finally {
      setIsCommenting(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this post?')) return;
    setActionError('');
    try {
      await deletePostById(post._id);
      onPostDeleted(post._id);
    } catch (err) {
      setActionError(err.message);
    }
  }

  return (
    <Card
      sx={{
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.08)',
          borderColor: '#cbd5e1',
        },
      }}
    >
      <CardHeader
        avatar={
          <Avatar
            sx={{
              bgcolor: getAvatarColor(post.username),
              fontWeight: 700,
              fontSize: '0.88rem',
              transition: 'transform 0.2s ease',
              '&:hover': { transform: 'scale(1.08)' },
            }}
          >
            {getInitials(post.username)}
          </Avatar>
        }
        title={
          <Typography variant="subtitle2" fontWeight={700}>
            {post.username}
          </Typography>
        }
        subheader={
          <Typography variant="caption" color="text.secondary">
            {formatTimeAgo(post.createdAt)}
          </Typography>
        }
        action={
          isOwner && (
            <Tooltip title="Delete post">
              <IconButton
                size="small"
                onClick={handleDelete}
                aria-label="Delete post"
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'error.main', bgcolor: '#fff1f2' },
                }}
              >
                <DeleteOutlineRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )
        }
        sx={{ pb: post.text ? 0.5 : 1.5 }}
      />

      {post.text && (
        <CardContent sx={{ pt: 0.5, pb: post.image ? 1.5 : 1 }}>
          <Typography
            variant="body1"
            sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontSize: '0.96rem' }}
          >
            {post.text}
          </Typography>
        </CardContent>
      )}

      {/* Fixed-height post image with hover zoom & click-to-expand lightbox */}
      {post.image && (
        <Box sx={{ px: 2, pb: 1 }}>
          <PostImagePreview src={post.image} alt={`Post by ${post.username}`} />
        </Box>
      )}

      <CardContent sx={{ pt: 0.5, pb: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography
            variant="caption"
            color="text.secondary"
            onClick={() => likes.length > 0 && setShowLikesList((prev) => !prev)}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              cursor: likes.length > 0 ? 'pointer' : 'default',
              '&:hover': likes.length > 0 ? { textDecoration: 'underline' } : undefined,
            }}
          >
            <FavoriteIcon
              sx={{ fontSize: 15, color: likes.length > 0 ? 'error.main' : '#cbd5e1' }}
            />
            {likes.length} {likes.length === 1 ? 'like' : 'likes'}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            onClick={() => setShowComments((prev) => !prev)}
            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
          >
            {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
          </Typography>
        </Stack>

        {likes.length > 0 && (
          <Box sx={{ mt: 0.5 }}>
            <Typography
              variant="caption"
              color="text.secondary"
              onClick={() => setShowLikesList((prev) => !prev)}
              sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
            >
              {getLikedBySummary()}
            </Typography>
            <Collapse in={showLikesList}>
              <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1 }}>
                {likes.map((like) => (
                  <Chip
                    key={like.user}
                    label={`@${like.username}`}
                    size="small"
                    clickable
                    sx={{
                      bgcolor: '#eff6ff',
                      color: 'primary.main',
                      fontWeight: 600,
                      fontSize: '0.74rem',
                    }}
                  />
                ))}
              </Stack>
            </Collapse>
          </Box>
        )}
      </CardContent>

      <Divider sx={{ mx: 2 }} />

      <CardActions sx={{ px: 2, py: 0.75, gap: 1 }}>
        <Button
          fullWidth
          onClick={handleLike}
          startIcon={hasLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          sx={{
            borderRadius: 2.5,
            color: hasLiked ? 'error.main' : 'text.secondary',
            bgcolor: hasLiked ? '#fff1f2' : 'transparent',
            '&:hover': {
              bgcolor: hasLiked ? '#ffe4e6' : '#fff1f2',
              color: 'error.main',
              boxShadow: 'none',
            },
          }}
        >
          {hasLiked ? 'Liked' : 'Like'}
        </Button>

        <Button
          fullWidth
          onClick={() => setShowComments((prev) => !prev)}
          startIcon={<ChatBubbleOutlineRoundedIcon />}
          sx={{
            borderRadius: 2.5,
            color: 'text.secondary',
            '&:hover': {
              bgcolor: '#eff6ff',
              color: 'primary.main',
              boxShadow: 'none',
            },
          }}
        >
          Comment
        </Button>
      </CardActions>

      {actionError && (
        <Box sx={{ px: 2, pb: 1.5 }}>
          <Alert severity="error">{actionError}</Alert>
        </Box>
      )}

      <Collapse in={showComments} unmountOnExit>
        <Divider />
        <CardContent sx={{ bgcolor: '#fafbfe' }}>
          <Box component="form" onSubmit={handleCommentSubmit}>
            <Stack direction="row" spacing={1} alignItems="center">
              <TextField
                fullWidth
                size="small"
                placeholder={currentUser ? 'Write a comment...' : 'Log in to write a comment...'}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onFocus={() => {
                  if (!currentUser) onRequireAuth('login');
                }}
                slotProps={{ htmlInput: { maxLength: 500 } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fff',
                    borderRadius: 999,
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                size="small"
                endIcon={<SendRoundedIcon fontSize="small" />}
                disabled={isCommenting || !commentText.trim()}
              >
                Send
              </Button>
            </Stack>
          </Box>

          {comments.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              No comments yet. Be the first to reply!
            </Typography>
          ) : (
            <Stack spacing={1.25} sx={{ mt: 2 }}>
              {comments.map((comment) => (
                <Stack key={comment._id} direction="row" spacing={1} alignItems="flex-start">
                  <Avatar
                    sx={{
                      width: 30,
                      height: 30,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      bgcolor: getAvatarColor(comment.username),
                    }}
                  >
                    {getInitials(comment.username)}
                  </Avatar>
                  <Box
                    sx={{
                      flex: 1,
                      bgcolor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: 3,
                      px: 1.5,
                      py: 1,
                      transition: 'border-color 0.18s ease, box-shadow 0.18s ease',
                      '&:hover': {
                        borderColor: '#cbd5e1',
                        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                      },
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="baseline" gap={1}>
                      <Typography variant="caption" fontWeight={700} color="text.primary">
                        {comment.username}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" fontSize="0.7rem">
                        {formatTimeAgo(comment.createdAt)}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ mt: 0.25, wordBreak: 'break-word' }}>
                      {comment.text}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
}

export default PostCard;
