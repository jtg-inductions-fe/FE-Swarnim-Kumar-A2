import { Link, useRouteError } from 'react-router';

import { Typography } from '@mui/material';

import { ErrorMessage, FallbackWrapper } from './GlobalErrorFallback.styles';

import { ERROR_MESSAGES } from '@constants';

export const GlobalErrorFallback = () => {
    const error = useRouteError();

    return (
        <FallbackWrapper role="alert">
            <Typography variant="h2">
                {ERROR_MESSAGES.GLOBAL.UNHANDLED_EXCEPTION}
            </Typography>
            <ErrorMessage variant="body1" color="error">
                {error instanceof Error ? error.message : String(error)}
            </ErrorMessage>
            <Link to="/">{ERROR_MESSAGES.GLOBAL.BACK_TO_HOME_BUTTON}</Link>
        </FallbackWrapper>
    );
};
