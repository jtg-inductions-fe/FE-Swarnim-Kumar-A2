import { FallbackProps } from 'react-error-boundary';

import { ERROR_MESSAGES } from '@constant';

export function GlobalErrorFallback({
    error,
    resetErrorBoundary,
}: FallbackProps) {
    return (
        <div role="alert" style={{ padding: '2rem', textAlign: 'center' }}>
            <h2>{ERROR_MESSAGES.GLOBAL.UNHANDLED_EXCEPTION}</h2>
            <h3 style={{ color: 'red' }}>
                {error instanceof Error ? error.message : String(error)}
            </h3>
            <button onClick={resetErrorBoundary}>
                {ERROR_MESSAGES.GLOBAL.TRY_AGAIN}
            </button>
        </div>
    );
}
