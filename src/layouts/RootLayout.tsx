import { Header } from 'components';
import { Outlet } from 'react-router';

import { Box, CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

export function RootLayout() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box>
                <Header />
                <Outlet />
            </Box>
        </ThemeProvider>
    );
}
