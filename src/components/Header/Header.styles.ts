import { Autocomplete, Box } from '@mui/material';
import { inputBaseClasses } from '@mui/material/InputBase';
import { alpha, styled } from '@mui/material/styles';

const Search = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    flexGrow: 1,
    paddingLeft: '1rem',
    height: '5rem',
    backgroundColor: alpha(theme.palette.common.white, 0.9),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 1),
    },
    maxWidth: '40rem',
}));

const StyledAutoComplete = styled(Autocomplete)(({ theme }) => ({
    width: '100%',
    [`& .${inputBaseClasses.root}`]: {
        color: theme.palette.common.black,
    },
}));

const StyledAppLogo = styled(Box)(() => ({
    flexGrow: 1,
    display: 'block',
}));

export { Search, StyledAppLogo, StyledAutoComplete };
