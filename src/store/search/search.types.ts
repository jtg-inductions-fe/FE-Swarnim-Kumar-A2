interface SearchState {
    query: string | null;
    page: number;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    hasNext: boolean;
    options: FetchedProfile[];
    error: string | null;
}

interface FetchedProfile {
    login: string;
    id: number;
    avatar_url: string;
    name: string | null;
}

interface FetchUsersResponse {
    items: FetchedProfile[];
    page: number;
    hasNext: boolean;
}

interface FetchUsersPayload {
    query: string | null;
    page: number;
}

interface GithubErrorResponse {
    message: string;
}

interface GithubResponse {
    items: FetchedProfile[];
}

export type {
    SearchState,
    FetchedProfile,
    FetchUsersResponse,
    FetchUsersPayload,
    GithubErrorResponse,
    GithubResponse,
};
