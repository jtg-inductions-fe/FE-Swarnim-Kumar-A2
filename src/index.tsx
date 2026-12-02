import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from 'App';
import { GlobalErrorFallback } from 'components/GlobalErrorFallback/GlobalErrorFallback.component';
import { ErrorBoundary } from 'react-error-boundary';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';
import { store } from 'store';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { theme } from '@theme';

const rootElement = document.getElementById('root') as HTMLElement;

createRoot(rootElement).render(
    <StrictMode>
        <Provider store={store}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <ErrorBoundary FallbackComponent={GlobalErrorFallback}>
                    <BrowserRouter>
                        <App />
                    </BrowserRouter>
                </ErrorBoundary>
            </ThemeProvider>
        </Provider>
    </StrictMode>,
);
