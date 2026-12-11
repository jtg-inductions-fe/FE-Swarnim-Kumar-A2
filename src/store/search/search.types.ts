interface FetchedProfile {
    login: string;
    id: number;
    avatar_url: string;
    name: string | null;
}

interface GithubResponse {
    items: FetchedProfile[];
}

export type { FetchedProfile, GithubResponse };
