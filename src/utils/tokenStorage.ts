function saveToStorage(key: string, value: string) {
    localStorage.setItem(key, value);
}

function clearStorage() {
    localStorage.clear();
}

function getFromStorage(key: string) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

export { saveToStorage, clearStorage, getFromStorage };
