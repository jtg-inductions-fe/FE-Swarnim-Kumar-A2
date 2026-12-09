import { useNavigate } from 'react-router';

import { logout } from 'store/auth/authSlice';
import { clearStorage } from 'utils';

import { AppBar, Box, TextField, Toolbar, Typography } from '@mui/material';

import { StyledButton } from '@components';
import { useAppDispatch, useIsAuthenticated } from '@store';

import { Search, StyledAppLogo, StyledAutoComplete } from './Header.styles';

export const Header = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const isAuthenticated = useIsAuthenticated();

    const handleLogout = () => {
        dispatch(logout());
        clearStorage();
        void navigate('/login', { replace: true });
    };

    return (
        <Box flexGrow={1}>
            <AppBar position="sticky">
                <Toolbar>
                    <StyledAppLogo>
                        <Typography variant="h2" noWrap>
                            GitSearch
                        </Typography>
                    </StyledAppLogo>
                    {isAuthenticated && (
                        <StyledButton onClick={handleLogout}>
                            Logout
                        </StyledButton>
                    )}
                    <Search>
                        <StyledAutoComplete
                            freeSolo
                            options={[]}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Search"
                                    variant="standard"
                                    size="small"
                                />
                            )}
                        />
                    </Search>
                </Toolbar>
            </AppBar>
        </Box>
    );
};
