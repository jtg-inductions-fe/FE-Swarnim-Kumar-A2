import { AppBar, Box, TextField, Toolbar, Typography } from '@mui/material';

import { Search, StyledAppLogo, StyledAutoComplete } from './Header.styles';

export function Header() {
    return (
        <Box flexGrow={1}>
            <AppBar position="sticky">
                <Toolbar>
                    <StyledAppLogo>
                        <Typography variant="h3" noWrap>
                            GitSearch
                        </Typography>
                    </StyledAppLogo>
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
