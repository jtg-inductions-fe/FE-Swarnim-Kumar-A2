import { TOKEN_LOCAL_STORAGE_KEY } from '@constants';

import { Token } from './tokenStorage.types';

function saveTokenToStorage(token: Token) {
    localStorage.setItem(TOKEN_LOCAL_STORAGE_KEY, token.token);
}

function clearStorage() {
    localStorage.clear();
}

function getTokenFromStorage() {
    return localStorage.getItem(TOKEN_LOCAL_STORAGE_KEY);
}

export { saveTokenToStorage, clearStorage, getTokenFromStorage };
