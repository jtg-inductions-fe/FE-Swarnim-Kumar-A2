import type {
    HTMLAttributes,
    Key,
    ReactNode,
    SyntheticEvent,
    UIEvent,
} from 'react';

import { Clear } from '@mui/icons-material';
import {
    Autocomplete,
    Avatar,
    CircularProgress,
    IconButton,
    Link,
    Typography,
} from '@mui/material';

import { SearchOption, SearchTextField } from './InfiniteAutocomplete.styles';

import type { FetchedProfile } from '@store';

export type InfiniteAutocompleteProps = {
    options: FetchedProfile[];
    open: boolean;
    inputValue: string;
    isLoading: boolean;
    isFetching: boolean;
    noOptionsText: ReactNode;
    loadingText: ReactNode;
    onOpen: () => void;
    onClose: () => void;
    onInputChange: (
        event: SyntheticEvent,
        newInputValue: string,
        reason: string,
    ) => void;
    onListboxScroll: (event: UIEvent<HTMLUListElement>) => void;
    onClear: () => void;
};

export const InfiniteAutocomplete = ({
    options,
    open,
    inputValue,
    isLoading,
    isFetching,
    noOptionsText,
    loadingText,
    onOpen,
    onClose,
    onInputChange,
    onListboxScroll,
    onClear,
}: InfiniteAutocompleteProps) => (
    <Autocomplete
        disableClearable
        open={open}
        onOpen={onOpen}
        onClose={onClose}
        options={options}
        getOptionLabel={(option) => option.login}
        getOptionKey={(option) => option.id}
        loading={isLoading}
        inputValue={inputValue}
        filterOptions={(availableOptions) => availableOptions}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        onInputChange={onInputChange}
        slotProps={{
            listbox: {
                onScroll: onListboxScroll,
            },
        }}
        popupIcon={null}
        noOptionsText={noOptionsText}
        loadingText={loadingText}
        renderOption={(
            props: HTMLAttributes<HTMLLIElement> & { key: unknown },
            option,
        ) => {
            const { key, ...listItemProps } = props;

            return (
                <Link href={`/user/${option.login}`} underline="none">
                    <SearchOption key={key as Key} {...listItemProps}>
                        <Avatar src={option.avatar_url} />
                        <Typography variant="body1" color="background.default">
                            {option.login}
                        </Typography>
                    </SearchOption>
                </Link>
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
                                {isFetching && (
                                    <CircularProgress
                                        color="primary"
                                        size={20}
                                    />
                                )}
                                {inputValue.length > 0 && (
                                    <IconButton edge="end" onClick={onClear}>
                                        <Clear aria-label="clear search" />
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
