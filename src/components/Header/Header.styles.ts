import { Autocomplete, Box, inputBaseClasses } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

const Search = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    flexGrow: 1,
    paddingLeft: theme.spacing(1),
    height: theme.spacing(12),
    backgroundColor: alpha(theme.palette.common.white, 0.9),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 1),
    },
    maxWidth: theme.spacing(100),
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
