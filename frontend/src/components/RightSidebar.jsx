import React from 'react';
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import TipsAndUpdatesRoundedIcon from '@mui/icons-material/TipsAndUpdatesRounded';
import { getAvatarColor, getInitials } from '../utils';

const TOPICS = [
  '#ReactJS',
  '#MaterialUI',
  '#FullStack',
  '#MongoDB',
  '#WebDev',
  '#Design',
];

// Component 4: Right sidebar showing Top Contributors, Trending Topics & Tips
function RightSidebar({ posts = [] }) {
  // Compute top contributors live from loaded posts
  const counts = {};
  posts.forEach((post) => {
    const name = post.username || 'User';
    counts[name] = (counts[name] || 0) + 1;
  });

  const contributors = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <Stack spacing={2} sx={{ position: { lg: 'sticky' }, top: { lg: 84 } }}>
      {/* Top Contributors Card */}
      <Card
        sx={{
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.08)',
            borderColor: '#cbd5e1',
          },
        }}
      >
        <CardContent>
          <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 1.5 }}>
            <GroupsRoundedIcon color="primary" fontSize="small" />
            <Typography variant="subtitle2" fontWeight={700}>
              Top Contributors
            </Typography>
          </Stack>

          {contributors.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Create the first post to appear on the leaderboard!
            </Typography>
          ) : (
            <Stack spacing={1.25}>
              {contributors.map(([username, postCount], index) => (
                <Stack
                  key={username}
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    p: 0.75,
                    borderRadius: 2.5,
                    transition: 'background-color 0.18s ease, transform 0.18s ease',
                    '&:hover': {
                      bgcolor: '#f1f5f9',
                      transform: 'translateX(3px)',
                    },
                  }}
                >
                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        bgcolor: getAvatarColor(username),
                      }}
                    >
                      {getInitials(username)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={600} lineHeight={1.2}>
                        {username}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {postCount} {postCount === 1 ? 'post' : 'posts'}
                      </Typography>
                    </Box>
                  </Stack>

                  <Chip
                    label={`#${index + 1}`}
                    size="small"
                    sx={{
                      height: 22,
                      fontWeight: 700,
                      fontSize: '0.7rem',
                      bgcolor: index === 0 ? '#fef3c7' : '#eff6ff',
                      color: index === 0 ? '#b45309' : 'primary.main',
                    }}
                  />
                </Stack>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>

      {/* Trending Topics Card */}
      <Card
        sx={{
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.08)',
            borderColor: '#cbd5e1',
          },
        }}
      >
        <CardContent>
          <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 1.5 }}>
            <TrendingUpRoundedIcon color="secondary" fontSize="small" />
            <Typography variant="subtitle2" fontWeight={700}>
              Trending Topics
            </Typography>
          </Stack>

          <Stack direction="row" flexWrap="wrap" gap={0.85}>
            {TOPICS.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                clickable
                size="small"
                variant="outlined"
                sx={{
                  fontWeight: 600,
                  borderColor: '#cbd5e1',
                  bgcolor: '#f8fafc',
                  '&:hover': {
                    bgcolor: '#eff6ff',
                    borderColor: 'primary.main',
                    color: 'primary.main',
                  },
                }}
              />
            ))}
          </Stack>
        </CardContent>
      </Card>

      {/* Quick Tip Card */}
      <Card
        sx={{
          background: 'linear-gradient(135deg, #eff6ff 0%, #eef2ff 100%)',
          borderColor: '#c7d2fe',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 12px 26px rgba(79, 70, 229, 0.14)',
          },
        }}
      >
        <CardContent>
          <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 0.75 }}>
            <TipsAndUpdatesRoundedIcon color="primary" fontSize="small" />
            <Typography variant="subtitle2" fontWeight={700} color="primary.dark">
              Community Tip
            </Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.55 }}>
            You can share text only, a photo only, or both. Click any photo in the feed to zoom in full screen!
          </Typography>
          <Divider sx={{ my: 1.25, borderColor: 'rgba(99, 102, 241, 0.2)' }} />
          <Typography variant="caption" color="primary.main" fontWeight={600}>
            Built with React • Material UI • MongoDB
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}

export default RightSidebar;
