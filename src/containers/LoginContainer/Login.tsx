import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { CLASSIC_PAT, FINE_GRAINED_PAT } from 'constants/regex';

import { CircularProgress } from '@mui/material';

import { StyledTextField } from '@components';
import { useLazyGetUserByTokenQuery } from '@store';

import {
    LoginDialog,
    LoginForm,
    LoginWrapper,
    SubmitButton,
} from './Login.styles';

import { ERROR_MESSAGES } from '@constants';
import { useNotification } from '@services';

export const LoginContainer = () => {
    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');

    const navigate = useNavigate();
    const [trigger, { isLoading }] = useLazyGetUserByTokenQuery();
    const { showError } = useNotification();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!(FINE_GRAINED_PAT.test(token) || CLASSIC_PAT.test(token))) {
            showError(ERROR_MESSAGES.LOGIN.INVALID_TOKEN);
            return;
        }

        const result = await trigger({ username, token });
        if ('error' in result) {
            showError(result.error);
        } else {
            void navigate('/');
        }
    };

    return (
        <LoginWrapper>
            <LoginDialog elevation={3}>
                <LoginForm
                    component="form"
                    onSubmit={(event) => {
                        void handleSubmit(event);
                    }}
                >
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
                        loading={isLoading}
                        loadingIndicator={
                            <CircularProgress
                                aria-label="Loading…"
                                size="3rem"
                            />
                        }
                    >
                        Submit
                    </SubmitButton>
                </LoginForm>
            </LoginDialog>
        </LoginWrapper>
    );
};
