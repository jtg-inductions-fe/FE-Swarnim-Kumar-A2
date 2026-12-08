import { createBrowserRouter } from 'react-router';

import { App } from 'App';
import { BaseLayout } from 'layouts/BaseLayout';

import { GlobalErrorFallback } from '@components';

import { Home, PageNotFound } from '@pages';

const router = createBrowserRouter([
    {
        Component: App,
        children: [
            {
                Component: BaseLayout,
                errorElement: <GlobalErrorFallback />,
                children: [
                    { index: true, Component: Home },
                    { path: '*', Component: PageNotFound },
                ],
            },
        ],
    },
]);

export { router };
