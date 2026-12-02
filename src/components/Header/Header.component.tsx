import {
    Search,
    SearchIconWrapper,
    StyledAppLogo,
    StyledInputBase,
} from 'components/Header/Header.styles';

import SearchIcon from '@mui/icons-material/Search';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export function Header() {
    return (
        <Box flexGrow={1}>
            <AppBar position="sticky">
                <Toolbar>
                    <StyledAppLogo>
                        <Typography variant="h3" noWrap component={'div'}>
                            GitSearch
                        </Typography>
                    </StyledAppLogo>
                    <Search>
                        <SearchIconWrapper>
                            <SearchIcon />
                        </SearchIconWrapper>
                        <StyledInputBase
                            placeholder="Search…"
                            inputProps={{ 'aria-label': 'search' }}
                        />
                    </Search>
                </Toolbar>
            </AppBar>
        </Box>
    );
}
