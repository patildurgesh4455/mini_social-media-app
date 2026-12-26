import { createTheme } from '@mui/material/styles';

// Material UI theme inspired by a vibrant modern social feed (TaskPlanet style)
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2563eb',
      dark: '#1d4ed8',
      light: '#60a5fa',
    },
    secondary: {
      main: '#6366f1',
    },
    error: {
      main: '#e11d48',
    },
    success: {
      main: '#059669',
    },
    background: {
      default: '#eef2f9',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a',
      secondary: '#64748b',
    },
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          boxShadow: 'none',
          transition: 'transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(37, 99, 235, 0.18)',
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #1d4ed8 0%, #4338ca 100%)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          transition: 'transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease',
          '&.MuiChip-clickable:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
          },
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          border: '1px solid #e2e8f0',
          borderRadius: 18,
          boxShadow: '0 2px 12px rgba(15, 23, 42, 0.04)',
          transition: 'transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'transform 0.18s ease, background-color 0.18s ease, color 0.18s ease',
          '&:hover': {
            transform: 'scale(1.08)',
          },
        },
      },
    },
  },
});

export default theme;
