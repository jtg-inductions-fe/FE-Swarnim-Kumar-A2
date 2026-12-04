import { Box, Typography } from '@mui/material';

import { ERROR_MESSAGES } from '@constants';

export function PageNotFound() {
    return (
        <Box>
            <Typography variant="h1" align="center">
                {ERROR_MESSAGES.GLOBAL.NOT_FOUND}
            </Typography>
        </Box>
    );
}
