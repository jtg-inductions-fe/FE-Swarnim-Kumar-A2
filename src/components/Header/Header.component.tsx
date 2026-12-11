import { AppBar, Box, TextField, Toolbar, Typography } from '@mui/material';

import { StyledButton } from '@components';

import { Search, StyledAppLogo, StyledAutoComplete } from './Header.styles';
import { HeaderProps } from './Header.types';

export const Header = ({ isAuthenticated, onLogout }: HeaderProps) => (
    <Box flexGrow={1}>
        <AppBar position="sticky">
            <Toolbar>
                <StyledAppLogo>
                    <Typography variant="h2" noWrap>
                        GitSearch
                    </Typography>
                </StyledAppLogo>
                {isAuthenticated && (
                    <StyledButton onClick={onLogout}>Logout</StyledButton>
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
