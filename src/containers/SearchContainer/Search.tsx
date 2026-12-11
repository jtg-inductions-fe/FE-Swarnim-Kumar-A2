import { type SyntheticEvent, type UIEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';

import { InfiniteAutocomplete } from '@components';
import { useSearchUsersInfiniteQuery } from '@store';

import { DEBOUNCE_DELAY_MS, ERROR_MESSAGES, MESSAGES } from '@constants';

const getSearchErrorMessage = (error: unknown): string | null => {
    if (typeof error === 'string') {
        return error;
    }

    if (typeof error !== 'object' || error === null) {
        return null;
    }

    if ('data' in error) {
        if (typeof error.data === 'string') {
            return error.data;
        }

        if (
            typeof error.data === 'object' &&
            error.data !== null &&
            'message' in error.data &&
            typeof error.data.message === 'string'
        ) {
            return error.data.message;
        }
    }

    if ('error' in error && typeof error.error === 'string') {
        return error.error;
    }

    if ('message' in error && typeof error.message === 'string') {
        return error.message;
    }

    return null;
};

export const SearchContainer = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isDebouncing, setIsDebouncing] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [debouncedQuery, setDebouncedQuery] = useState('');

    const urlQuery = searchParams.get('query') ?? '';
    const normalizedQuery = urlQuery.trim();

    useEffect(() => {
        if (!normalizedQuery) {
            setDebouncedQuery('');
            setIsDebouncing(false);
            return;
        }

        setIsDebouncing(true);
        const timer = setTimeout(() => {
            setDebouncedQuery(normalizedQuery);
            setIsDebouncing(false);
        }, DEBOUNCE_DELAY_MS);

        return () => {
            clearTimeout(timer);
        };
    }, [normalizedQuery]);

    const search = useSearchUsersInfiniteQuery(debouncedQuery, {
        skip: !debouncedQuery,
    });
    const isCurrentQuery = debouncedQuery === normalizedQuery;
    const pages = isCurrentQuery ? (search.data?.pages ?? []) : [];
    const options = pages.flatMap((page) => page.items);
    const isLoading =
        isDebouncing ||
        (Boolean(normalizedQuery) && !isCurrentQuery) ||
        search.isFetching;

    const handleListboxScroll = (event: UIEvent<HTMLUListElement>) => {
        if (isLoading || !search.hasNextPage) {
            return;
        }

        const listboxNode = event.currentTarget;
        const isNearBottom =
            listboxNode.scrollHeight -
                listboxNode.clientHeight -
                listboxNode.scrollTop <=
            500;

        if (isNearBottom) {
            void search.fetchNextPage();
        }
    };

    const updateQueryParam = (newInputValue: string) => {
        setSearchParams(
            (prevParams) => {
                const nextParams = new URLSearchParams(prevParams);
                if (newInputValue.trim()) {
                    nextParams.set('query', newInputValue);
                } else {
                    nextParams.delete('query');
                }
                return nextParams;
            },
            { replace: true },
        );
    };

    const handleInputChange = (
        _: SyntheticEvent,
        newInputValue: string,
        reason: string,
    ) => {
        if (reason === 'input' || reason === 'clear') {
            updateQueryParam(newInputValue);
        }
    };

    const handleClear = () => {
        setIsOpen(false);
        updateQueryParam('');
    };

    const noOptionsText =
        search.isError && isCurrentQuery
            ? (getSearchErrorMessage(search.error) ??
              ERROR_MESSAGES.SEARCH.FAILED_TO_GET_USERS)
            : MESSAGES.SEARCH.NO_USERS_FOUND;

    return (
        <InfiniteAutocomplete
            options={options}
            open={isOpen && normalizedQuery.length > 0}
            inputValue={urlQuery}
            isLoading={isLoading}
            isFetching={search.isFetching}
            noOptionsText={noOptionsText}
            loadingText={MESSAGES.SEARCH.SEARCHING}
            onOpen={() => setIsOpen(true)}
            onClose={() => setIsOpen(false)}
            onInputChange={handleInputChange}
            onListboxScroll={handleListboxScroll}
            onClear={handleClear}
        />
    );
};
