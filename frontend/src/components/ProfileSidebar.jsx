import React from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PhotoLibraryRoundedIcon from '@mui/icons-material/PhotoLibraryRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { getAvatarColor, getInitials } from '../utils';

// Component 2: Left profile summary & navigation sidebar with hover effects
function ProfileSidebar({
  user,
  filter,
  stats,
  onSelectFilter,
  onOpenAuth,
  onFocusComposer,
}) {
  const navItems = [
    { key: 'all', label: 'All Posts', icon: <HomeRoundedIcon fontSize="small" /> },
    { key: 'images', label: 'Photo Feed', icon: <PhotoLibraryRoundedIcon fontSize="small" /> },
    ...(user
      ? [{ key: 'mine', label: 'My Posts', icon: <PersonRoundedIcon fontSize="small" /> }]
      : []),
  ];

  return (
    <Stack spacing={2} sx={{ position: { lg: 'sticky' }, top: { lg: 84 } }}>
      {/* Profile Card */}
      <Card
        sx={{
          overflow: 'hidden',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 12px 28px rgba(37, 99, 235, 0.12)',
            borderColor: '#cbd5e1',
          },
        }}
      >
        {/* Gradient cover banner */}
        <Box
          sx={{
            height: 76,
            background: 'linear-gradient(135deg, #2563eb 0%, #6366f1 55%, #0ea5e9 100%)',
          }}
        />
        <CardContent sx={{ pt: 0, textAlign: 'center' }}>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              mx: 'auto',
              mt: -4,
              mb: 1,
              border: '3px solid #fff',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.14)',
              bgcolor: user ? getAvatarColor(user.username) : '#2563eb',
              fontSize: '1.25rem',
              fontWeight: 700,
            }}
          >
            {user ? getInitials(user.username) : <AutoAwesomeRoundedIcon />}
          </Avatar>

          <Typography variant="subtitle1" fontWeight={700}>
            {user ? user.username : 'Welcome, Guest'}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            {user ? user.email : 'Sign in to post, like & comment'}
          </Typography>

          <Divider sx={{ mb: 1.5 }} />

          {/* Live community stats */}
          <Stack direction="row" justifyContent="space-around" sx={{ mb: 2 }}>
            <Box>
              <Typography variant="subtitle2" fontWeight={800} color="primary.main">
                {stats.posts}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Posts
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" fontWeight={800} color="error.main">
                {stats.likes}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Likes
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" fontWeight={800} color="secondary.main">
                {stats.comments}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Comments
              </Typography>
            </Box>
          </Stack>

          {user ? (
            <Button
              fullWidth
              variant="contained"
              size="small"
              startIcon={<AddCircleOutlineRoundedIcon />}
              onClick={onFocusComposer}
            >
              New Post
            </Button>
          ) : (
            <Stack spacing={1}>
              <Button fullWidth variant="contained" size="small" onClick={() => onOpenAuth('signup')}>
                Create Account
              </Button>
              <Button fullWidth variant="outlined" size="small" onClick={() => onOpenAuth('login')}>
                Log in
              </Button>
            </Stack>
          )}
        </CardContent>
      </Card>

      {/* Quick Navigation Card */}
      <Card
        sx={{
          '&:hover': {
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)',
          },
        }}
      >
        <CardContent sx={{ p: 1.25 }}>
          <Typography
            variant="caption"
            fontWeight={700}
            color="text.secondary"
            sx={{ px: 1.5, pt: 0.5, pb: 0.75, display: 'block', letterSpacing: 0.5 }}
          >
            EXPLORE
          </Typography>
          <List disablePadding>
            {navItems.map((item) => {
              const active = filter === item.key;
              return (
                <ListItemButton
                  key={item.key}
                  selected={active}
                  onClick={() => onSelectFilter(item.key)}
                  sx={{
                    borderRadius: 2.5,
                    mb: 0.5,
                    transition: 'transform 0.18s ease, background-color 0.18s ease',
                    '&:hover': {
                      bgcolor: '#eff6ff',
                      transform: 'translateX(4px)',
                    },
                    '&.Mui-selected': {
                      bgcolor: '#eff6ff',
                      color: 'primary.main',
                      '& .MuiListItemIcon-root': { color: 'primary.main' },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: active ? 'primary.main' : 'text.secondary' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: { variant: 'body2', fontWeight: active ? 700 : 500 },
                    }}
                  />
                </ListItemButton>
              );
            })}
          </List>
        </CardContent>
      </Card>
    </Stack>
  );
}

export default ProfileSidebar;
