import { Button, styled } from '@mui/material';

const StyledButton = styled(Button)(({ theme }) => ({
    width: 'auto',
    padding: theme.spacing(2),
    margin: theme.spacing(0, 2),
    backgroundColor: theme.palette.secondary.main,
}));

export { StyledButton };
