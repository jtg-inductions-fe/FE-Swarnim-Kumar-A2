import { RouterProvider } from 'react-router/dom';
import { router } from 'routes';

import { Box } from '@mui/material';

export function App() {
    return (
        <Box>
            <RouterProvider router={router} />
        </Box>
    );
}
