import { useNavigate } from 'react-router';
import { logout } from 'store/auth/authSlice';
import { useAppDispatch } from 'store/hooks';

import { AppBar, Box, TextField, Toolbar, Typography } from '@mui/material';

import { Button } from '@components';

import { Search, StyledAppLogo, StyledAutoComplete } from './Header.styles';

export function Header() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        await navigate('/login', { replace: true });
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
                    <Button onClick={handleLogout}>Logout</Button>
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
}
