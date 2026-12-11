import { useSyncExternalStore } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getFromStorage, STORAGE_CHANGE_EVENT } from '@utils';

import type { AppDispatch, RootState } from './store';

import { TOKEN_LOCAL_STORAGE_KEY } from '@constants';

const useAppDispatch = useDispatch.withTypes<AppDispatch>();
const useAppSelector = useSelector.withTypes<RootState>();

const subscribeToAuthChanges = (onStoreChange: () => void) => {
    if (typeof window === 'undefined') {
        return () => {};
    }

    window.addEventListener('storage', onStoreChange);
    window.addEventListener(STORAGE_CHANGE_EVENT, onStoreChange);

    return () => {
        window.removeEventListener('storage', onStoreChange);
        window.removeEventListener(STORAGE_CHANGE_EVENT, onStoreChange);
    };
};

const getIsAuthenticated = () =>
    Boolean(getFromStorage(TOKEN_LOCAL_STORAGE_KEY));

const useIsAuthenticated = () =>
    useSyncExternalStore(subscribeToAuthChanges, getIsAuthenticated);

export { useAppDispatch, useAppSelector, useIsAuthenticated };
