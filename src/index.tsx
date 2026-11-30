import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from 'App';
import { GlobalErrorFallback } from 'components/GlobalErrorFallback/GlobalErrorFallback';
import { ErrorBoundary } from 'react-error-boundary';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';
import { store } from 'redux/store';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

const rootElement = document.getElementById('root') as HTMLElement;

createRoot(rootElement).render(
    <StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <ErrorBoundary FallbackComponent={GlobalErrorFallback}>
                <BrowserRouter>
                    <Provider store={store}>
                        <App />
                    </Provider>
                </BrowserRouter>
            </ErrorBoundary>
        </ThemeProvider>
    </StrictMode>,
);
