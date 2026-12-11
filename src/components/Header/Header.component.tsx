import { AppBar, Box, Toolbar, Typography } from '@mui/material';

import { StyledButton } from '@components';

import { Search, StyledAppLogo } from './Header.styles';
import { HeaderProps } from './Header.types';

export const Header = ({
    isAuthenticated,
    onLogout,
    searchBar,
}: HeaderProps) => (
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
                {searchBar && <Search>{searchBar}</Search>}
            </Toolbar>
        </AppBar>
    </Box>
);
