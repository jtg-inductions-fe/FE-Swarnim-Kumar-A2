import { Outlet } from 'react-router';

import { Header } from 'components';

import { Box, CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

export const RootLayout = () => (
    <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box>
            <Header />
            <Outlet />
        </Box>
    </ThemeProvider>
);
