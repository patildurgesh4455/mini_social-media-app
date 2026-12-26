import React, { useState } from 'react';
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { getAvatarColor, getInitials } from '../utils';

// 4 curated featured showcase posts with fixed local images (/images/featured-*.jpg)
const FEATURED_POSTS = [
  {
    id: 'feat-1',
    tag: 'Workspace',
    title: 'Morning coding setup',
    author: 'Aarav',
    likes: 42,
    image: '/images/featured-1.jpg',
    caption: 'Starting the morning with clean coffee, React, and Material UI components.',
  },
  {
    id: 'feat-2',
    tag: 'Community',
    title: 'Project launch day!',
    author: 'Priya',
    likes: 68,
    image: '/images/featured-2.jpg',
    caption: 'Wrapped up our first full-stack milestone together — grateful for the team!',
  },
  {
    id: 'feat-3',
    tag: 'Moments',
    title: 'Golden hour by the water',
    author: 'Rohan',
    likes: 54,
    image: '/images/featured-3.jpg',
    caption: 'Stepping away from the screen for a peaceful sunset walk across the promenade.',
  },
  {
    id: 'feat-4',
    tag: 'UI Design',
    title: 'Sketching the new feed',
    author: 'Meera',
    likes: 37,
    image: '/images/featured-4.jpg',
    caption: 'Planning clean cards, spacing, and smooth hover states before writing code.',
  },
];

// Component 3: 4-card Featured Highlights grid with fixed-height images & hover effects
function FeaturedHighlights() {
  const [selected, setSelected] = useState(null);

  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.25 }}>
        <Stack direction="row" alignItems="center" spacing={0.75}>
          <AutoAwesomeRoundedIcon color="primary" fontSize="small" />
          <Typography variant="subtitle1" fontWeight={700}>
            Featured Highlights
          </Typography>
        </Stack>
        <Chip
          label="4 Picks"
          size="small"
          sx={{ bgcolor: '#eff6ff', color: 'primary.main', fontWeight: 700, fontSize: '0.72rem' }}
        />
      </Stack>

      {/* Responsive 2x2 / 4-card grid with fixed image height */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' },
          gap: 1.5,
        }}
      >
        {FEATURED_POSTS.map((item) => (
          <Card
            key={item.id}
            onClick={() => setSelected(item)}
            sx={{
              cursor: 'pointer',
              overflow: 'hidden',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 14px 28px rgba(37, 99, 235, 0.16)',
                borderColor: 'primary.light',
              },
              '&:hover .featured-img': {
                transform: 'scale(1.08)',
              },
            }}
          >
            <Box sx={{ position: 'relative', height: 112, overflow: 'hidden', bgcolor: '#e2e8f0' }}>
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                className="featured-img"
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.35s ease',
                }}
              />
              <Chip
                label={item.tag}
                size="small"
                sx={{
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  height: 22,
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  bgcolor: 'rgba(15, 23, 42, 0.68)',
                  color: '#fff',
                  backdropFilter: 'blur(4px)',
                }}
              />
            </Box>

            <CardContent sx={{ p: 1.25, '&:last-child': { pb: 1.25 } }}>
              <Typography
                variant="caption"
                fontWeight={700}
                noWrap
                sx={{ display: 'block', mb: 0.75 }}
              >
                {item.title}
              </Typography>

              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ minWidth: 0 }}>
                  <Avatar
                    sx={{
                      width: 20,
                      height: 20,
                      fontSize: '0.6rem',
                      fontWeight: 700,
                      bgcolor: getAvatarColor(item.author),
                    }}
                  >
                    {getInitials(item.author)}
                  </Avatar>
                  <Typography variant="caption" color="text.secondary" noWrap>
                    {item.author}
                  </Typography>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={0.25}>
                  <FavoriteIcon sx={{ fontSize: 12, color: 'error.main' }} />
                  <Typography variant="caption" color="text.secondary" fontWeight={600}>
                    {item.likes}
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Preview dialog when clicking any featured card */}
      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} maxWidth="sm" fullWidth>
        {selected && (
          <>
            <DialogTitle sx={{ pb: 1 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <Avatar sx={{ bgcolor: getAvatarColor(selected.author), width: 34, height: 34 }}>
                    {getInitials(selected.author)}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {selected.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      by {selected.author} • {selected.tag}
                    </Typography>
                  </Box>
                </Stack>
                <IconButton size="small" onClick={() => setSelected(null)} aria-label="Close">
                  <CloseRoundedIcon fontSize="small" />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent>
              <Box
                component="img"
                src={selected.image}
                alt={selected.title}
                sx={{
                  width: '100%',
                  height: 280,
                  objectFit: 'cover',
                  borderRadius: 3,
                  border: '1px solid #e2e8f0',
                  mb: 1.5,
                }}
              />
              <Typography variant="body2" color="text.primary">
                {selected.caption}
              </Typography>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
}

export default FeaturedHighlights;
