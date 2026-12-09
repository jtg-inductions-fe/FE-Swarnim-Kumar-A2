import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getFromStorage, saveToStorage } from '@utils';

import {
    AuthState,
    GithubCredentials,
    GithubErrorResponse,
    GithubProfile,
    LoginResponse,
} from './auth.types';

import { ERROR_MESSAGES, TOKEN_LOCAL_STORAGE_KEY } from '@constants';

export const loginWithGithub = createAsyncThunk<
    LoginResponse,
    GithubCredentials,
    { rejectValue: string }
>('auth/loginWithGithub', async (credentials, { rejectWithValue }) => {
    try {
        const response = await fetch(`https://api.github.com/user`, {
            method: 'GET',
            headers: {
                Accept: 'application/vnd.github+json',
                Authorization: `Bearer ${credentials.token}`,
            },
        });

        if (!response.ok) {
            const errorData = (await response.json()) as GithubErrorResponse;
            return rejectWithValue(
                errorData.message || ERROR_MESSAGES.LOGIN.BAD_CREDENTIALS,
            );
        }

        const userData = (await response.json()) as GithubProfile;

        if (
            credentials.username.toLowerCase() !== userData.login.toLowerCase()
        ) {
            return rejectWithValue(ERROR_MESSAGES.LOGIN.BAD_CREDENTIALS);
        }

        saveToStorage(TOKEN_LOCAL_STORAGE_KEY, credentials.token);
        return {
            user: userData,
            token: credentials.token,
        };
    } catch {
        return rejectWithValue(ERROR_MESSAGES.GLOBAL.UNEXPECTED_ERROR);
    }
});

const initialState: AuthState = {
    error: null,
    status: 'idle',
    isAuthenticated: getFromStorage(TOKEN_LOCAL_STORAGE_KEY) ? true : false,
    user: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginWithGithub.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(loginWithGithub.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.user = action.payload.user;
                state.isAuthenticated = true;
            })
            .addCase(loginWithGithub.rejected, (state, action) => {
                state.status = 'failed';
                state.error =
                    action.payload ??
                    action.error.message ??
                    'An unexpected error';
                state.isAuthenticated = false;
            });
    },
});

export const {
    actions: { clearError, logout },
    reducer: authReducer,
} = authSlice;
