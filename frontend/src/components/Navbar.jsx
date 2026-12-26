import React from 'react';
import {
  AppBar,
  Avatar,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AddBoxRoundedIcon from '@mui/icons-material/AddBoxRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { getAvatarColor, getInitials } from '../utils';

// Top AppBar + mobile BottomNavigation built with Material UI
function Navbar({ user, onOpenAuth, onLogout, onNavigateFeed, onFocusComposer }) {
  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1.5, justifyContent: 'space-between', minHeight: 64 }}>
            {/* Brand logo with hover glow */}
            <Box
              onClick={onNavigateFeed}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                cursor: 'pointer',
                '&:hover .brand-badge': {
                  transform: 'scale(1.08) rotate(-4deg)',
                  boxShadow: '0 8px 18px rgba(37, 99, 235, 0.35)',
                },
              }}
            >
              <Box
                className="brand-badge"
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2.75,
                  background: 'linear-gradient(135deg, #2563eb, #6366f1)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.28)',
                  transition: 'transform 0.22s ease, box-shadow 0.22s ease',
                }}
              >
                <ForumRoundedIcon fontSize="small" />
              </Box>
              <Box sx={{ lineHeight: 1.15 }}>
                <Typography variant="subtitle1" fontWeight={800} lineHeight={1.1}>
                  MiniSocial
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight={500}>
                  Community Feed
                </Typography>
              </Box>
            </Box>

            {/* Auth buttons or current user chip */}
            <Stack direction="row" spacing={1} alignItems="center">
              {user ? (
                <>
                  <Chip
                    clickable
                    onClick={onFocusComposer}
                    avatar={
                      <Avatar
                        sx={{
                          bgcolor: getAvatarColor(user.username),
                          color: '#fff !important',
                          fontWeight: 700,
                          fontSize: '0.72rem',
                        }}
                      >
                        {getInitials(user.username)}
                      </Avatar>
                    }
                    label={user.username}
                    variant="outlined"
                    sx={{
                      fontWeight: 600,
                      borderColor: '#e2e8f0',
                      bgcolor: '#f8fafc',
                      display: { xs: 'none', sm: 'inline-flex' },
                    }}
                  />
                  <Button
                    color="inherit"
                    size="small"
                    startIcon={<LogoutRoundedIcon fontSize="small" />}
                    onClick={onLogout}
                    sx={{ color: 'text.secondary' }}
                  >
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    color="inherit"
                    size="small"
                    onClick={() => onOpenAuth('login')}
                    sx={{ color: 'text.secondary' }}
                  >
                    Log in
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => onOpenAuth('signup')}
                  >
                    Sign up
                  </Button>
                </>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Bottom navigation bar shown on mobile screens (TaskPlanet app feel) */}
      <Paper
        elevation={3}
        sx={{
          display: { xs: 'block', sm: 'none' },
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 30,
          borderRadius: 0,
          borderTop: '1px solid #e2e8f0',
        }}
      >
        <BottomNavigation showLabels value={0}>
          <BottomNavigationAction
            label="Feed"
            icon={<HomeRoundedIcon />}
            onClick={onNavigateFeed}
          />
          <BottomNavigationAction
            label="Post"
            icon={<AddBoxRoundedIcon />}
            onClick={onFocusComposer}
          />
          <BottomNavigationAction
            label={user ? 'Log out' : 'Account'}
            icon={user ? <LogoutRoundedIcon /> : <PersonRoundedIcon />}
            onClick={() => (user ? onLogout() : onOpenAuth('login'))}
          />
        </BottomNavigation>
      </Paper>
    </>
  );
}

export default Navbar;
