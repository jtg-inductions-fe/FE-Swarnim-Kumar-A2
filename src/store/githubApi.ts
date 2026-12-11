import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { getFromStorage, saveToStorage } from '@utils';

import { setToken } from './auth/authSlice';
import type { GithubResponse } from './search/search.types';
import {
    GithubCredentials,
    GithubProfile,
    GithubUser,
} from './types/auth.types';

import {
    ERROR_MESSAGES,
    SEARCH_RESULTS_PER_PAGE,
    TOKEN_LOCAL_STORAGE_KEY,
} from '@constants';

export const githubApi = createApi({
    reducerPath: 'githubApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://api.github.com/',
        prepareHeaders: (headers) => {
            const token = getFromStorage(TOKEN_LOCAL_STORAGE_KEY);
            if (token && !headers.has('Authorization')) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            headers.set('Accept', 'application/vnd.github+json');
        },
    }),
    endpoints: (build) => ({
        getUserByToken: build.query<GithubProfile, GithubCredentials>({
            async queryFn(credentials, queryApi, _extraOptions, fetchWithBQ) {
                const result = await fetchWithBQ({
                    url: 'user',
                    headers: {
                        Authorization: `Bearer ${credentials.token}`,
                    },
                });

                if (result.error) {
                    return { error: result.error };
                }

                const userData = result.data as GithubProfile;

                if (
                    userData.login.toLowerCase() !==
                    credentials.username.toLowerCase()
                ) {
                    return {
                        error: {
                            status: 404,
                            data: ERROR_MESSAGES.LOGIN.BAD_CREDENTIALS,
                        },
                    };
                }

                saveToStorage(TOKEN_LOCAL_STORAGE_KEY, credentials.token);
                queryApi.dispatch(setToken(credentials.token));

                return { data: userData };
            },
        }),
        searchUsers: build.infiniteQuery<GithubResponse, string, number>({
            query: ({ queryArg, pageParam }) => ({
                url: 'search/users',
                params: {
                    q: queryArg,
                    page: pageParam,
                    per_page: SEARCH_RESULTS_PER_PAGE,
                },
            }),
            infiniteQueryOptions: {
                initialPageParam: 1,
                getNextPageParam: (lastPage, _allPages, lastPageParam) =>
                    lastPage.items.length >= SEARCH_RESULTS_PER_PAGE
                        ? lastPageParam + 1
                        : undefined,
            },
        }),
        getUserByUsername: build.query<GithubUser, string>({
            query: (username) => `users/${encodeURIComponent(username)}`,
        }),
    }),
});

export const {
    useGetUserByTokenQuery,
    useLazyGetUserByTokenQuery,
    useSearchUsersInfiniteQuery,
    useGetUserByUsernameQuery,
} = githubApi;
