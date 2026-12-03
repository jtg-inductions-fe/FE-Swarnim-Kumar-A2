import { Button, styled } from '@mui/material';

const ButtonWrapper = styled(Button)((theme) => ({
    width: 50,
    backgroundColor: theme.theme.palette.secondary.main,
}));

export { ButtonWrapper };
