import type { Metadata } from 'next';
import './globals.css';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '@/theme';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Campus Notifications',
  description: 'Campus Notifications Microservice',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppBar position="sticky" elevation={0}>
              <Toolbar sx={{ justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: '0.1em' }}>
                  CAMPUS_SYSTEM
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Link href="/" passHref>
                    <Button variant="text" sx={{ border: 'none', '&:hover': { border: 'none', textDecoration: 'underline' } }}>
                      [ALL]
                    </Button>
                  </Link>
                  <Link href="/priority" passHref>
                    <Button variant="text" sx={{ border: 'none', '&:hover': { border: 'none', textDecoration: 'underline' } }}>
                      [PRIORITY]
                    </Button>
                  </Link>
                </Box>
              </Toolbar>
            </AppBar>
            <Container maxWidth="md" sx={{ py: 8, position: 'relative', zIndex: 1 }}>
              {children}
            </Container>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
