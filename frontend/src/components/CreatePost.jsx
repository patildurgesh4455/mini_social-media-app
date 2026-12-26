import React, { useRef, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Collapse,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { createPost } from '../api';
import { compressImageFile, getAvatarColor, getInitials } from '../utils';

// Post composer card built with Material UI.
// Users can post text only, image only, or both.
function CreatePost({ user, composerRef, onPostCreated, onRequireAuth }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [imageUrlDraft, setImageUrlDraft] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  // Guest banner when not logged in
  if (!user) {
    return (
      <Card
        ref={composerRef}
        sx={{
          background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #0ea5e9 100%)',
          color: '#fff',
          border: 'none',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 14px 32px rgba(37, 99, 235, 0.28)',
          },
        }}
      >
        <CardContent sx={{ py: 2.5 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            justifyContent="space-between"
          >
            <Box>
              <Typography variant="h6" fontWeight={800}>
                Share something with the community
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.92 }}>
                Log in or sign up to post text, photos, like, and comment.
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
              <Button
                variant="contained"
                onClick={() => onRequireAuth('signup')}
                sx={{
                  background: '#fff',
                  color: '#1d4ed8',
                  '&:hover': { background: '#eff6ff', color: '#1e40af' },
                }}
              >
                Sign up
              </Button>
              <Button
                variant="outlined"
                onClick={() => onRequireAuth('login')}
                sx={{
                  borderColor: 'rgba(255,255,255,0.65)',
                  color: '#fff',
                  '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.12)' },
                }}
              >
                Log in
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    );
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }

    setError('');
    try {
      const compressed = await compressImageFile(file);
      setImage(compressed);
      setShowUrlInput(false);
      setImageUrlDraft('');
    } catch (err) {
      setError(err.message);
    }
  }

  function handleApplyUrl() {
    const trimmed = imageUrlDraft.trim();
    if (!trimmed) return;
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      setError('Image URL must start with http:// or https://');
      return;
    }
    setError('');
    setImage(trimmed);
    setShowUrlInput(false);
  }

  function clearImage() {
    setImage('');
    setImageUrlDraft('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedText = text.trim();
    const finalImage = image.trim();

    if (!trimmedText && !finalImage) {
      setError('Write something or add an image before posting.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const newPost = await createPost({ text: trimmedText, image: finalImage });
      onPostCreated(newPost);
      setText('');
      clearImage();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card
      ref={composerRef}
      sx={{
        '&:hover': {
          borderColor: '#cbd5e1',
          boxShadow: '0 10px 26px rgba(15, 23, 42, 0.07)',
        },
      }}
    >
      <CardContent sx={{ pb: '14px !important' }}>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <Avatar
              sx={{
                bgcolor: getAvatarColor(user.username),
                fontWeight: 700,
                fontSize: '0.88rem',
              }}
            >
              {getInitials(user.username)}
            </Avatar>

            <TextField
              fullWidth
              multiline
              minRows={2}
              maxRows={6}
              placeholder={`What's on your mind, ${user.username}?`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              slotProps={{ htmlInput: { maxLength: 1000 } }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: '#f6f8fc',
                  borderRadius: 3,
                  transition: 'background-color 0.18s ease',
                  '&:hover': { bgcolor: '#eff3fa' },
                  '&.Mui-focused': { bgcolor: '#fff' },
                },
              }}
            />
          </Stack>

          <Collapse in={showUrlInput}>
            <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
              <TextField
                fullWidth
                size="small"
                type="url"
                placeholder="Paste image URL (https://...)"
                value={imageUrlDraft}
                onChange={(e) => setImageUrlDraft(e.target.value)}
              />
              <Button variant="outlined" size="small" onClick={handleApplyUrl}>
                Attach
              </Button>
            </Stack>
          </Collapse>

          {/* Fixed-height image preview */}
          {image && (
            <Box
              sx={{
                position: 'relative',
                mt: 1.5,
                height: 240,
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                bgcolor: '#f8fafc',
              }}
            >
              <Box
                component="img"
                src={image}
                alt="Selected upload preview"
                sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <IconButton
                size="small"
                onClick={clearImage}
                aria-label="Remove image"
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  bgcolor: 'rgba(15, 23, 42, 0.72)',
                  color: '#fff',
                  '&:hover': { bgcolor: 'rgba(15, 23, 42, 0.9)' },
                }}
              >
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 1.5 }}>
              {error}
            </Alert>
          )}

          <Divider sx={{ my: 1.5 }} />

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={0.5}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileChange}
              />
              <Button
                size="small"
                color="inherit"
                startIcon={<PhotoLibraryOutlinedIcon fontSize="small" />}
                onClick={() => fileInputRef.current?.click()}
                sx={{
                  color: 'text.secondary',
                  '&:hover': { bgcolor: '#eff6ff', color: 'primary.main' },
                }}
              >
                Photo
              </Button>
              <Button
                size="small"
                color={showUrlInput ? 'primary' : 'inherit'}
                startIcon={<LinkRoundedIcon fontSize="small" />}
                onClick={() => setShowUrlInput((prev) => !prev)}
                sx={{
                  color: showUrlInput ? 'primary.main' : 'text.secondary',
                  '&:hover': { bgcolor: '#eff6ff', color: 'primary.main' },
                }}
              >
                Image URL
              </Button>
            </Stack>

            <Button
              type="submit"
              variant="contained"
              endIcon={<SendRoundedIcon fontSize="small" />}
              disabled={submitting}
            >
              {submitting ? 'Posting...' : 'Post'}
            </Button>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
}

export default CreatePost;
