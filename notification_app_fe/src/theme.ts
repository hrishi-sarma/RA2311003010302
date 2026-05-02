'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#000000',
    },
    secondary: {
      main: '#666666',
    },
    background: {
      default: 'transparent',
      paper: 'rgba(255, 255, 255, 0.8)',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#444444',
    },
  },
  typography: {
    fontFamily: '"Courier New", Courier, monospace',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase',
    },
    h6: {
      fontWeight: 600,
      letterSpacing: '0.05em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          color: 'var(--foreground)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--glass-bg) !important',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--glass-border)',
          color: 'var(--foreground)',
          boxShadow: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: '1px solid var(--foreground)',
          color: 'var(--foreground)',
          '&:hover': {
            backgroundColor: 'var(--foreground)',
            color: 'var(--background)',
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: 'inherit',
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          color: 'var(--foreground)',
          '& fieldset': {
            borderColor: 'var(--glass-border) !important',
          },
          '&:hover fieldset': {
            borderColor: 'var(--foreground) !important',
          },
          '&.Mui-focused fieldset': {
            borderColor: 'var(--foreground) !important',
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: 'var(--foreground)',
          opacity: 0.7,
          '&.Mui-focused': {
            color: 'var(--foreground)',
            opacity: 1,
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        icon: {
          color: 'var(--foreground)',
        },
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          color: 'var(--foreground)',
          borderColor: 'var(--glass-border)',
          '&.Mui-selected': {
            backgroundColor: 'var(--foreground)',
            color: 'var(--background)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--glass-bg)',
          backdropFilter: 'blur(15px)',
          border: '1px solid var(--glass-border)',
          boxShadow: 'none',
          borderRadius: 0,
          color: 'var(--foreground)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontWeight: 600,
          fontSize: '0.75rem',
          backgroundColor: 'var(--foreground)',
          color: 'var(--background)',
        },
      },
    },
  },
});

export default theme;
