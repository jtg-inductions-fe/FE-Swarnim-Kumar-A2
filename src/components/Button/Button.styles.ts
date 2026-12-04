import { Button, styled } from '@mui/material';

const ButtonWrapper = styled(Button)((theme) => ({
    width: 'auto',
    padding: '10px',
    margin: '0px 15px',
    backgroundColor: theme.theme.palette.secondary.main,
}));

export { ButtonWrapper };
