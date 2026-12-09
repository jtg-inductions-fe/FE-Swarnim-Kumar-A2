import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { getFromStorage } from '@utils';

import {
    FetchedProfile,
    FetchUsersPayload,
    FetchUsersResponse,
    GithubErrorResponse,
    GithubResponse,
    SearchState,
} from './search.types';

import {
    ERROR_MESSAGES,
    SEARCH_RESULTS_PER_PAGE,
    TOKEN_LOCAL_STORAGE_KEY,
} from '@constants';

const initialState: SearchState = {
    query: null,
    page: 1,
    status: 'idle',
    hasNext: true,
    options: [],
    error: null,
};

export const fetchUsers = createAsyncThunk<
    FetchUsersResponse,
    FetchUsersPayload,
    { rejectValue: string }
>('search/fetchUsers', async (query, { rejectWithValue }) => {
    try {
        const trimmedQuery = query.query?.trim();
        if (!trimmedQuery) {
            return {
                items: [],
                page: 1,
                hasNext: false,
            };
        }
        const searchTerm = encodeURIComponent(trimmedQuery);

        const patToken = getFromStorage(TOKEN_LOCAL_STORAGE_KEY);
        const response = await fetch(
            `https://api.github.com/search/users?q=${searchTerm}&page=${query.page}&per_page=${SEARCH_RESULTS_PER_PAGE}`,
            {
                method: 'GET',
                headers: {
                    Accept: 'application/vnd.github+json',
                    Authorization: patToken ? `Bearer ${patToken}` : '',
                },
            },
        );

        if (!response.ok) {
            const errorData = (await response.json()) as GithubErrorResponse;
            return rejectWithValue(errorData.message);
        }

        const res = (await response.json()) as GithubResponse;
        const users: FetchedProfile[] = (res.items ?? []).map(
            (user: FetchedProfile) => ({
                login: user.login,
                id: user.id,
                avatar_url: user.avatar_url,
                name: user.name,
            }),
        );

        return {
            items: users,
            page: query.page,
            hasNext: users.length >= SEARCH_RESULTS_PER_PAGE,
        };
    } catch {
        return rejectWithValue(ERROR_MESSAGES.GLOBAL.UNEXPECTED_ERROR);
    }
});

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.query = action.payload;
            state.page = 1;
            state.options = [];
            state.hasNext = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                if (action.meta.arg.query !== state.query) {
                    return;
                }
                const { items, page, hasNext } = action.payload;
                state.status = 'succeeded';
                state.page = page;
                state.hasNext = hasNext;
                state.options =
                    page === 1 ? items : [...state.options, ...items];
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                if (action.meta.arg.query !== state.query) {
                    return;
                }
                state.status = 'failed';
                state.hasNext = false;
                state.error =
                    action.payload ??
                    action.error.message ??
                    ERROR_MESSAGES.SEARCH.FAILED_TO_GET_USERS;
            });
    },
});

export const {
    actions: { setSearchQuery },
    reducer: searchReducer,
} = searchSlice;
