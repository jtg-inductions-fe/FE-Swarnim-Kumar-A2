import { Navigate, Outlet } from 'react-router';

import { useIsAuthenticated } from '@store';

export const GuestRoute = () => {
    const isAuthenticated = useIsAuthenticated();

    if (isAuthenticated) {
        return <Navigate to="/" />;
    }

    return <Outlet />;
};
