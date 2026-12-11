import { type PropsWithChildren, useCallback, useState } from 'react';

import { Alert, Snackbar } from '@mui/material';

import { NotificationContext } from './NotificationContext';

import { ERROR_MESSAGES } from '@constants';

const getErrorMessage = (error: unknown): string => {
    if (typeof error === 'string') {
        return error;
    }

    if (typeof error !== 'object' || error === null) {
        return ERROR_MESSAGES.GLOBAL.UNEXPECTED_ERROR;
    }

    if ('data' in error) {
        if (typeof error.data === 'string') {
            return error.data;
        }

        if (
            typeof error.data === 'object' &&
            error.data !== null &&
            'message' in error.data &&
            typeof error.data.message === 'string'
        ) {
            return error.data.message;
        }
    }

    if ('error' in error && typeof error.error === 'string') {
        return error.error;
    }

    if ('message' in error && typeof error.message === 'string') {
        return error.message;
    }

    return ERROR_MESSAGES.GLOBAL.UNEXPECTED_ERROR;
};

export const NotificationProvider = ({ children }: PropsWithChildren) => {
    const [message, setMessage] = useState('');

    const showError = useCallback((error: unknown) => {
        setMessage(getErrorMessage(error));
    }, []);

    const closeNotification = () => setMessage('');

    return (
        <NotificationContext.Provider value={{ showError }}>
            {children}
            <Snackbar
                open={Boolean(message)}
                autoHideDuration={6000}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                onClose={closeNotification}
            >
                <Alert
                    severity="error"
                    variant="filled"
                    onClose={closeNotification}
                >
                    {message}
                </Alert>
            </Snackbar>
        </NotificationContext.Provider>
    );
};
