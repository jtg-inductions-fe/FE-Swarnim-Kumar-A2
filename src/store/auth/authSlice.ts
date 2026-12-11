import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { getFromStorage } from '@utils';

import { TOKEN_LOCAL_STORAGE_KEY } from '@constants';

type TokenState = {
    value: string | null;
};

const initialState: TokenState = {
    value: getFromStorage(TOKEN_LOCAL_STORAGE_KEY),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action: PayloadAction<string>) => {
            state.value = action.payload;
        },
        clearToken: (state) => {
            state.value = null;
        },
    },
});

export const { setToken, clearToken } = authSlice.actions;
export const authReducer = authSlice.reducer;
