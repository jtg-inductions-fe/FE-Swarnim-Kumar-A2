import { Box, type BoxProps, Paper } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { StyledButton } from '@components';

const LoginWrapper = styled(Box)(({ theme }) => ({
    boxSizing: 'border-box',
    display: 'flex',
    minHeight: 'calc(100vh - 64px)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing(3),
}));

const LoginDialog = styled(Paper)(({ theme }) => ({
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: '400px',
    padding: theme.spacing(5),
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.secondary.main,
    border: `1px solid ${alpha(theme.palette.grey[500], 0.2)}`,
    borderRadius: theme.shape.borderRadius * 2,
}));

const LoginForm = styled(Box)<BoxProps>(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(3),
}));

const SubmitButton = styled(StyledButton)({
    width: '100%',
    margin: 0,
});

export { LoginDialog, LoginForm, LoginWrapper, SubmitButton };
