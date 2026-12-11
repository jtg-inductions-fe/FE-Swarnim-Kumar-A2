import { Outlet } from 'react-router';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

import { NotificationProvider } from '@services';

export const App = () => (
    <ThemeProvider theme={theme}>
        <CssBaseline />
        <NotificationProvider>
            <Outlet />
        </NotificationProvider>
    </ThemeProvider>
);
