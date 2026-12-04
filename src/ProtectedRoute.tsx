import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from 'store/hooks';

export const ProtectedRoute = () => {
    const { isAuthenticated } = useAppSelector((state) => state.authReducer);

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    return <Outlet />;
};
