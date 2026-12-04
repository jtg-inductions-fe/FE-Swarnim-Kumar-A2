import { TOKEN_LOCAL_STORAGE_KEY } from '@constants';

import { Token } from './tokenStorage.types';

function saveTokenToStorage(token: Token) {
    localStorage.setItem(TOKEN_LOCAL_STORAGE_KEY, token.token);
}

function clearStorage() {
    localStorage.clear();
}

function getTokenFromStorage() {
    try {
        return localStorage.getItem(TOKEN_LOCAL_STORAGE_KEY);
    } catch {
        return null;
    }
}

export { saveTokenToStorage, clearStorage, getTokenFromStorage };
