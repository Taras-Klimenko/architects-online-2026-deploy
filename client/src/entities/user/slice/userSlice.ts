import { createSlice } from "@reduxjs/toolkit";
import { refreshThunk, registerThunk, loginThunk, logoutThunk } from "../api/UserThunk";
import { initialUserState } from "../model";


const userSlice = createSlice({
    name: 'user',
    initialState: initialUserState,
    reducers: {
        setUser: (state, action ) => {
            state.user = action.payload;
        }
    },

    extraReducers: (builder) => {

        // обработка продления сессии

        builder.addCase(refreshThunk.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(refreshThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload;
            state.error = null;
            state.isInitialized = true;
        })
        builder.addCase(refreshThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload ?? null;
            state.isInitialized = true;
        })

        // обработка регистрации
        builder.addCase(registerThunk.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(registerThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload;
            state.error = null;
            state.isInitialized = true;
        })
        builder.addCase(registerThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload ?? null;
            state.isInitialized = true;
        })

        // обработка входа
        builder.addCase(loginThunk.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(loginThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload;
            state.error = null;
            state.isInitialized = true;
        })
        builder.addCase(loginThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload ?? null;
            state.isInitialized = true;
        })

        // обработка выхода
        builder.addCase(logoutThunk.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(logoutThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.error = null;
            state.isInitialized = true;
        })
        builder.addCase(logoutThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload ?? null;
            state.isInitialized = true;
        })
    }
})


export const {setUser} = userSlice.actions;
export const userReducer = userSlice.reducer;