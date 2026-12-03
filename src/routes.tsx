import { RootLayout } from 'layouts/RootLayout';
import { createBrowserRouter } from 'react-router';

import { GlobalErrorFallback } from '@components';
import { Home, PageNotFound } from '@pages';

const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayout,
        errorElement: <GlobalErrorFallback />,
        children: [
            { index: true, Component: Home },
            { path: '*', Component: PageNotFound },
        ],
    },
]);

export { router };
