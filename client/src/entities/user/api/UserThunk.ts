import { createAsyncThunk } from '@reduxjs/toolkit'
import { axiosInstance, setAccessToken } from '@/shared/lib/axiosInstance';
import type { UserWithToken, LoginUser, NewUser, User } from '../model';
import type { ServerResponseType } from '@/shared/types';
import { AxiosError } from 'axios';


const USER_THUNK_NAMES = {
    REGISTER: 'user/register',
    LOGIN: 'user/login',
    REFRESH: 'user/refresh',
    LOGOUT: 'user/logout',
} as const;

const USER_API_URLS = {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
} as const;



// Thunk для продления сессии
export const refreshThunk = createAsyncThunk<User, void, { rejectValue: string }>(USER_THUNK_NAMES.REFRESH, async (_, { rejectWithValue }) => {
    try {
        const { data } = await axiosInstance.get<ServerResponseType<UserWithToken>>(USER_API_URLS.REFRESH);

        if (data.statusCode === 200 && data.data?.user) {
            setAccessToken(data.data?.accessToken ?? '');
            return data.data?.user ?? null;
        }

        return rejectWithValue(data.message || 'Ошибка при продлении сессии');
    } catch (error) {
        return rejectWithValue((error as AxiosError).message || 'Ошибка при продлении сессии');
    }
})


// Thunk для регистрации
export const registerThunk = createAsyncThunk<User, NewUser, { rejectValue: string }>(USER_THUNK_NAMES.REGISTER, async (userData, { rejectWithValue }) => {
    try {
        const { data } = await axiosInstance.post<ServerResponseType<UserWithToken>>(USER_API_URLS.REGISTER, userData);

        if (data.statusCode === 201 && data.data?.user) {
            setAccessToken(data.data?.accessToken ?? '');
            return data.data?.user ?? null;
        }

        return rejectWithValue(data.message || 'Ошибка при регистрации');
    } catch (error) {
        return rejectWithValue((error as AxiosError).message || 'Ошибка при регистрации');
    }
})

// Thunk для входа
export const loginThunk = createAsyncThunk<User, LoginUser, { rejectValue: string }>(USER_THUNK_NAMES.LOGIN, async (userData, { rejectWithValue }) => {
    try {
        const { data } = await axiosInstance.post<ServerResponseType<UserWithToken>>(USER_API_URLS.LOGIN, userData);

        if (data.statusCode === 200 && data.data?.user) {
            setAccessToken(data.data?.accessToken ?? '');
            return data.data?.user ?? null;
        }

        return rejectWithValue(data.message || 'Ошибка при входе');
    } catch (error) {
        return rejectWithValue((error as AxiosError).message || 'Ошибка при входе');
    }
})

// Thunk для выхода

export const logoutThunk = createAsyncThunk<null, void, { rejectValue: string }>(USER_THUNK_NAMES.LOGOUT, async (_, { rejectWithValue }) => {
    try {
        const { data } = await axiosInstance.post<ServerResponseType<null>>(USER_API_URLS.LOGOUT);

        if (data.statusCode === 200) {
            setAccessToken('');
            return null;
        }

        return rejectWithValue(data.message || 'Ошибка при выходе');
    } catch (error) {
        return rejectWithValue((error as AxiosError).message || 'Ошибка при выходе');
    }
})