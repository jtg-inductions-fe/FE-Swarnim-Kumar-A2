export const STORAGE_CHANGE_EVENT = 'app-storage-change';

const notifyStorageChange = () => {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
    }
};

function saveToStorage(key: string, value: string) {
    localStorage.setItem(key, value);
    notifyStorageChange();
}

function clearStorage(key: string) {
    try {
        localStorage.removeItem(key);
        notifyStorageChange();
    } catch {
        return null;
    }
}

function getFromStorage(key: string) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

export { saveToStorage, clearStorage, getFromStorage };
