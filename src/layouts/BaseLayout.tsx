import { Outlet } from 'react-router';

import { Header } from 'components';

import { Box } from '@mui/material';

export const BaseLayout = () => (
    <Box>
        <Header />
        <Outlet />
    </Box>
);
