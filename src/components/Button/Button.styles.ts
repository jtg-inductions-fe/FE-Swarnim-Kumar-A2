import { alpha, Button, styled } from '@mui/material';

const StyledButton = styled(Button)(({ theme }) => ({
    width: 'auto',
    height: theme.spacing(10),
    padding: theme.spacing(2),
    margin: theme.spacing(0, 2),
    backgroundColor: alpha(theme.palette.secondary.main, 0.8),
    color: theme.palette.common.white,
    '&:hover': {
        backgroundColor: theme.palette.secondary.main,
    },
}));

const StyledBigButton = styled(Button)(({ theme }) => ({
    width: theme.typography.pxToRem(200),
    height: theme.spacing(15),
    padding: theme.spacing(2),
    backgroundColor: alpha(theme.palette.secondary.main, 0.8),
    color: theme.palette.common.white,
    '&:hover': {
        backgroundColor: theme.palette.secondary.main,
    },
}));

export { StyledButton, StyledBigButton };
