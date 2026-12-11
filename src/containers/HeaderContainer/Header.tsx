import { useNavigate } from 'react-router';

import { Header } from '@components';
import { useIsAuthenticated } from '@store';
import { clearStorage } from '@utils';

import { TOKEN_LOCAL_STORAGE_KEY } from '@constants';

export const HeaderContainer = () => {
    const navigate = useNavigate();
    const isAuthenticated = useIsAuthenticated();

    const handleLogout = () => {
        clearStorage(TOKEN_LOCAL_STORAGE_KEY);
        void navigate('/login', { replace: true });
    };

    return <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />;
};
