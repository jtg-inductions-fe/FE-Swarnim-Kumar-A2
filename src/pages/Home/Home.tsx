import { Box, Typography } from '@mui/material';

import { MESSAGES } from '@constants';

export const Home = () => (
    <Box>
        <Typography variant="h2" align="center">
            {MESSAGES.HOME.HOME_PAGE_TEXT}
        </Typography>
    </Box>
);
