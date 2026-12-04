import { ButtonWrapper } from 'components/Button';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { alpha, styled } from '@mui/material/styles';

const LoginWrapper = styled(Box)(({ theme }) => ({
    boxSizing: 'border-box',
    display: 'flex',
    minHeight: 'calc(100dvh - 64px)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing(3),
}));

const LoginDialog = styled(Paper)(({ theme }) => ({
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: 400,
    padding: theme.spacing(5),
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.secondary.main,
    border: `1px solid ${alpha(theme.palette.grey[500], 0.2)}`,
    borderRadius: theme.shape.borderRadius * 2,
}));

const LoginForm = styled('form')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(3),
}));

const SubmitButton = styled(ButtonWrapper)({
    width: '100%',
    margin: 0,
});

export { LoginDialog, LoginForm, LoginWrapper, SubmitButton };
