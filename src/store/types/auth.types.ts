interface AuthState {
    error: string | null;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    isAuthenticated: boolean;
    user: GithubProfile | null;
}

interface GithubCredentials {
    username: string;
    token: string;
}

interface GithubProfile {
    login: string;
    id: number;
    avatar_url: string;
    name: string | null;
}

interface LoginResponse {
    user: GithubProfile;
    // token: string;
}

interface GithubErrorResponse {
    message: string;
}

export type {
    AuthState,
    GithubCredentials,
    GithubProfile,
    GithubErrorResponse,
    LoginResponse,
};
