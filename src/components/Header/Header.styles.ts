import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledAppLogo = styled(Box)(() => ({
    flexGrow: 1,
    display: 'block',
}));

const Search = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    width: theme.typography.pxToRem(400),
    height: theme.typography.pxToRem(50),
    marginLeft: theme.spacing(2),
}));

export { Search, StyledAppLogo };
