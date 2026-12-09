import React, { HTMLAttributes, UIEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';

import { Clear } from '@mui/icons-material';
import {
    Autocomplete,
    Avatar,
    CircularProgress,
    IconButton,
    Typography,
} from '@mui/material';

import {
    fetchUsers,
    setSearchQuery,
    useAppDispatch,
    useAppSelector,
} from '@store';

import { SearchOption, SearchTextField } from './Autcomplete.styles';

import { DEBOUNCE_DELAY_MS, ERROR_MESSAGES, MESSAGES } from '@constants';

export const InfiniteAutocomplete = () => {
    const dispatch = useAppDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const [isDebouncing, setIsDebouncing] = useState(false);

    const urlQuery = searchParams.get('query') ?? '';

    const { query, options, page, hasNext, status, error } = useAppSelector(
        (state) => state.searchReducer,
    );
    const [isOpen, setIsOpen] = useState(false);
    const isLoading = isDebouncing || status == 'loading';

    useEffect(() => {
        if (!urlQuery.trim()) {
            setIsDebouncing(false);
            return;
        }

        setIsDebouncing(true);
        let activeRequest: { abort: () => void } | null = null;

        const timer = setTimeout(() => {
            dispatch(setSearchQuery(urlQuery));
            activeRequest = dispatch(fetchUsers({ query: urlQuery, page: 1 }));
            setIsDebouncing(false);
        }, DEBOUNCE_DELAY_MS);

        return () => {
            clearTimeout(timer);
            activeRequest?.abort();
        };
    }, [dispatch, urlQuery]);

    const handleListboxScroll = (event: UIEvent<HTMLUListElement>) => {
        if (isLoading || query !== urlQuery || !hasNext) {
            return;
        }
        const listboxNode = event.currentTarget;
        const isNearBottom =
            listboxNode.scrollHeight -
                listboxNode.clientHeight -
                listboxNode.scrollTop <=
            500;

        if (isNearBottom && hasNext) {
            void dispatch(fetchUsers({ query: urlQuery, page: page + 1 }));
        }
    };

    const handleInputChange = (
        _: unknown,
        newInputValue: string,
        reason: string,
    ) => {
        if (reason === 'input' || reason === 'clear') {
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
        }
    };

    return (
        <Autocomplete
            disableClearable
            onOpen={() => setIsOpen(true)}
            onClose={() => setIsOpen(false)}
            open={isOpen && urlQuery.length > 0}
            options={options}
            getOptionLabel={(option) => option.login}
            getOptionKey={(option) => option.id}
            loading={isLoading}
            inputValue={urlQuery}
            filterOptions={(x) => x}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            onInputChange={handleInputChange}
            slotProps={{
                listbox: {
                    onScroll: handleListboxScroll,
                },
            }}
            popupIcon={null}
            noOptionsText={
                status === 'failed'
                    ? (error ?? ERROR_MESSAGES.SEARCH.FAILED_TO_GET_USERS)
                    : MESSAGES.SEARCH.NO_USERS_FOUND
            }
            loadingText={MESSAGES.SEARCH.SEARCHING}
            renderOption={(
                props: HTMLAttributes<HTMLLIElement> & { key: unknown },
                option,
            ) => {
                const { key, ...listItemProps } = props;

                return (
                    <SearchOption key={key as React.Key} {...listItemProps}>
                        <Avatar src={option.avatar_url} />
                        <Typography variant="body1" color="background.default">
                            {option.login}
                        </Typography>
                    </SearchOption>
                );
            }}
            renderInput={(params) => (
                <SearchTextField
                    {...params}
                    placeholder="Search Users"
                    slotProps={{
                        input: {
                            ...params.InputProps,
                            endAdornment: (
                                <>
                                    {status == 'loading' && (
                                        <CircularProgress
                                            color="primary"
                                            size={20}
                                        />
                                    )}
                                    {urlQuery.length > 0 && (
                                        <IconButton
                                            edge="end"
                                            onClick={() => {
                                                setIsOpen(false);
                                                handleInputChange(
                                                    null,
                                                    '',
                                                    'clear',
                                                );
                                            }}
                                        >
                                            <Clear aria-label="clear search"></Clear>
                                        </IconButton>
                                    )}
                                    {params.InputProps.endAdornment}
                                </>
                            ),
                        },
                    }}
                />
            )}
        />
    );
};
