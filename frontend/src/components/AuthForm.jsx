import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { loginUser, signupUser } from '../api';

// Material UI Dialog for both Log In and Sign Up
function AuthForm({ initialMode = 'login', onClose, onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'signup'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isSignup = mode === 'signup';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = isSignup
        ? await signupUser(username, email, password)
        : await loginUser(email, password);

      onAuthSuccess(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="h6" fontWeight={700}>
              {isSignup ? 'Create your account' : 'Welcome back'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {isSignup
                ? 'Join MiniSocial to post, like, and comment.'
                : 'Log in to share posts and interact with the feed.'}
            </Typography>
          </Box>
          <IconButton size="small" onClick={onClose} aria-label="Close">
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Tabs
          value={mode}
          onChange={(_, newValue) => {
            setMode(newValue);
            setError('');
          }}
          variant="fullWidth"
          sx={{
            mb: 2.5,
            bgcolor: '#f2f5fa',
            borderRadius: 999,
            minHeight: 40,
            p: 0.5,
            '& .MuiTabs-indicator': { display: 'none' },
          }}
        >
          <Tab
            value="login"
            label="Log in"
            sx={{
              minHeight: 34,
              borderRadius: 999,
              textTransform: 'none',
              fontWeight: 600,
              '&.Mui-selected': {
                bgcolor: '#fff',
                color: 'text.primary',
                boxShadow: '0 1px 4px rgba(15, 23, 42, 0.08)',
              },
            }}
          />
          <Tab
            value="signup"
            label="Sign up"
            sx={{
              minHeight: 34,
              borderRadius: 999,
              textTransform: 'none',
              fontWeight: 600,
              '&.Mui-selected': {
                bgcolor: '#fff',
                color: 'text.primary',
                boxShadow: '0 1px 4px rgba(15, 23, 42, 0.08)',
              },
            }}
          />
        </Tabs>

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            {isSignup && (
              <TextField
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. rahul_dev"
                fullWidth
                size="small"
                required
                slotProps={{ htmlInput: { minLength: 2, maxLength: 30 } }}
              />
            )}

            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              fullWidth
              size="small"
              required
            />

            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignup ? 'At least 6 characters' : 'Enter your password'}
              fullWidth
              size="small"
              required
              slotProps={{ htmlInput: { minLength: isSignup ? 6 : undefined } }}
            />

            {error && <Alert severity="error">{error}</Alert>}

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={loading}
              sx={{ py: 1.2 }}
            >
              {loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : isSignup ? (
                'Create Account'
              ) : (
                'Log In'
              )}
            </Button>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default AuthForm;
