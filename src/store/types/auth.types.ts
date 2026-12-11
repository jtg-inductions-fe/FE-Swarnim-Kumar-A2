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
}

interface GithubErrorResponse {
    message: string;
}

interface GithubUser {
    login: string;
    name: string | null;
    avatar_url: string;
    location: string | null;
    followers: number;
    following: number;
    html_url: string;
    bio: string | null;
    email: string | null;
    blog: string;
}

export type {
    AuthState,
    GithubCredentials,
    GithubProfile,
    GithubErrorResponse,
    LoginResponse,
    GithubUser,
};
