import { configureStore } from '@reduxjs/toolkit';

import { authReducer } from './auth/authSlice';
import { githubApi } from './githubApi';

export function setupStore() {
    return configureStore({
        reducer: {
            [githubApi.reducerPath]: githubApi.reducer,
            auth: authReducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(githubApi.middleware),
    });
}

const store = setupStore();

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export { store, type AppDispatch, type RootState };
