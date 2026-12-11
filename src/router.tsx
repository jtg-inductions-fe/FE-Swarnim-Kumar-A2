import { createBrowserRouter } from 'react-router';

import { App } from 'App';
import { GuestRoute } from 'GuestRoute';
import { BaseLayout } from 'layouts/BaseLayout';

import { GlobalErrorFallback } from '@components';

import { Home, LoginPage, NotFoundPage, ProfilePage } from '@pages';

const router = createBrowserRouter([
    {
        Component: App,
        children: [
            { path: '*', Component: NotFoundPage },
            {
                Component: BaseLayout,
                errorElement: <GlobalErrorFallback />,
                children: [
                    { index: true, Component: Home },
                    { path: 'user/:username', Component: ProfilePage },
                    {
                        Component: GuestRoute,
                        children: [{ path: '/login', Component: LoginPage }],
                    },
                ],
            },
        ],
    },
]);

export { router };
