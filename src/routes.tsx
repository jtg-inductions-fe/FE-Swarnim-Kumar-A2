import { RootLayout } from 'layouts/RootLayout';
import { ProtectedRoute } from 'ProtectedRoute';
import { createBrowserRouter } from 'react-router';

import { GlobalErrorFallback } from '@components';
import { Home, LoginPage, PageNotFound } from '@pages';

const router = createBrowserRouter([
    { path: '*', Component: PageNotFound },
    {
        path: '/',
        Component: RootLayout,
        errorElement: <GlobalErrorFallback />,
        children: [
            { path: 'login', Component: LoginPage },
            {
                Component: ProtectedRoute,
                children: [{ index: true, Component: Home }],
            },
        ],
    },
]);

export { router };
