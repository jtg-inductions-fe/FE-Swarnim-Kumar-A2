import { Typography } from '@mui/material';

import { ERROR_MESSAGES } from '@constants';

export const NotFoundPage = () => (
    <Typography variant="h1" align="center">
        {ERROR_MESSAGES.GLOBAL.NOT_FOUND}
    </Typography>
);
