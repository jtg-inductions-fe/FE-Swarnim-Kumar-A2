import { useLocation, useNavigate } from 'react-router';

import { Header } from '@components';
import { clearToken, useAppDispatch, useIsAuthenticated } from '@store';
import { clearStorage } from '@utils';

import { SearchContainer } from '../SearchContainer/Search';

import { TOKEN_LOCAL_STORAGE_KEY } from '@constants';

export const HeaderContainer = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { pathname } = useLocation();
    const isAuthenticated = useIsAuthenticated();

    const handleLogout = () => {
        clearStorage(TOKEN_LOCAL_STORAGE_KEY);
        dispatch(clearToken());
        void navigate('/login', { replace: true });
    };

    return (
        <Header
            isAuthenticated={isAuthenticated}
            onLogout={handleLogout}
            searchBar={pathname === '/login' ? null : <SearchContainer />}
        />
    );
};
