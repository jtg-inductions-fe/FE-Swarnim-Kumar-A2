import { Outlet } from 'react-router';

import { Box } from '@mui/material';

import { HeaderContainer } from '@containers';

export const BaseLayout = () => (
    <Box>
        <HeaderContainer />
        <Outlet />
    </Box>
);
