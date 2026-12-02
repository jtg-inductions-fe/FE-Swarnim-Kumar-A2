import type { FallbackProps } from 'react-error-boundary';

import { Button, Typography } from '@mui/material';

import { ERROR_MESSAGES } from '@constants';

import { ErrorMessage, FallbackWrapper } from './GlobalErrorFallback.styles';

export function GlobalErrorFallback({
    error,
    resetErrorBoundary,
}: FallbackProps) {
    return (
        <FallbackWrapper role="alert">
            <Typography variant="h2">
                {ERROR_MESSAGES.GLOBAL.UNHANDLED_EXCEPTION}
            </Typography>
            <ErrorMessage variant="body1" color="error">
                {error instanceof Error ? error.message : String(error)}
            </ErrorMessage>
            <Button onClick={resetErrorBoundary} variant="contained">
                {ERROR_MESSAGES.GLOBAL.TRY_AGAIN}
            </Button>
        </FallbackWrapper>
    );
}
