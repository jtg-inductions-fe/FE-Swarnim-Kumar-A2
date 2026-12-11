import type { ReactNode } from 'react';

type HeaderProps = {
    isAuthenticated: boolean;
    onLogout: () => void;
    searchBar: ReactNode;
};

export { type HeaderProps };
