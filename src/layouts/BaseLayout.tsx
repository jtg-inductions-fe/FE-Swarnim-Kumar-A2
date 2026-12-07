import { Header } from 'components';
import { Outlet } from 'react-router';

import { Box } from '@mui/material';

export function BaseLayout() {
    return (
        <Box>
            <Header />
            <Outlet />
        </Box>
    );
}
