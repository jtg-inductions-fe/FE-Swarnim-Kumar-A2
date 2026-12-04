import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { authReducer } from './auth/authSlice';

const rootReducer = combineReducers({
    authReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export function setupStore(preloadedState?: Partial<RootState>) {
    return configureStore({
        reducer: rootReducer,
        preloadedState,
    });
}

export const store = setupStore();
export type AppDispatch = typeof store.dispatch;
