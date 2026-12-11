import { Link } from 'react-router';

import { Typography } from '@mui/material';

import { FallbackWrapper } from './GlobalErrorFallback.styles';

import { ERROR_MESSAGES } from '@constants';

export const GlobalErrorFallback = () => (
    <FallbackWrapper role="alert">
        <Typography variant="h2">
            {ERROR_MESSAGES.GLOBAL.UNHANDLED_EXCEPTION}
        </Typography>
        <Link to="/">{ERROR_MESSAGES.GLOBAL.BACK_TO_HOME_BUTTON}</Link>
    </FallbackWrapper>
);
