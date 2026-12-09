import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { clearError, loginWithGithub } from 'store/auth/authSlice';
import { useAppDispatch, useAppSelector } from 'store/hooks';

import { Alert, CircularProgress } from '@mui/material';

import { StyledTextField } from '@components';

import {
    LoginDialog,
    LoginForm,
    LoginWrapper,
    SubmitButton,
} from './Login.styles';

export const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');

    const { status, error } = useAppSelector((state) => state.authReducer);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await dispatch(loginWithGithub({ username, token })).unwrap();
        void navigate('/');
    };

    return (
        <LoginWrapper>
            <LoginDialog>
                <LoginForm onSubmit={(e) => void handleSubmit(e)}>
                    <StyledTextField
                        label="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <StyledTextField
                        label="PAT token"
                        type="password"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                    />
                    <SubmitButton
                        type="submit"
                        loading={status == 'loading'}
                        loadingIndicator={
                            <CircularProgress
                                aria-label="Loading…"
                                size="3rem"
                            />
                        }
                    >
                        Submit
                    </SubmitButton>
                    {error && (
                        <Alert
                            severity="error"
                            onClose={() => dispatch(clearError())}
                        >
                            {error}
                        </Alert>
                    )}
                </LoginForm>
            </LoginDialog>
        </LoginWrapper>
    );
};
