import { App } from 'App';
import { BaseLayout } from 'layouts/BaseLayout';
import { ProtectedRoute } from 'ProtectedRoute';
import { createBrowserRouter } from 'react-router';

import { GlobalErrorFallback } from '@components';
import { Home, LoginPage, PageNotFound } from '@pages';

const router = createBrowserRouter([
    { path: '*', Component: PageNotFound },
    {
        Component: App,
        children: [
            {
                Component: BaseLayout,
                errorElement: <GlobalErrorFallback />,
                children: [
                    { index: true, Component: Home },
                    { path: '*', Component: PageNotFound },
                    { path: 'login', Component: LoginPage },
                    {
                        Component: ProtectedRoute,
                        children: [{ index: true, Component: Home }],
                    },
                ],
            }
        ],
    },
]);

export { router };
