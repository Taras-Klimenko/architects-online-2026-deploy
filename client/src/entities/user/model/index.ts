export type User = {
    id: number;
    name: string;
    email: string;
    password: string;
    createdAt: string;
    updatedAt: string;
}

export type UserWithToken = {
    user: User;
    accessToken: string;
}

export type NewUser = {
    name: string;
    email: string;
    password: string;
}

export type LoginUser = {
    email: string;
    password: string;
}

export type UserState = {
    user: User | null;
    isLoading: boolean;
    error: string | null;
    isInitialized: boolean;
}

export const initialUserState: UserState = {
    user: null,
    isLoading: false,
    error: null,
    isInitialized: false
}