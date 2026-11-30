import { configureStore } from '@reduxjs/toolkit';
import { userReducer } from '@/entities/user/slice/userSlice';

// создаем глобальное хранилище (store)
export const store = configureStore({
    reducer: {
        user: userReducer
    }
});


// типы для глобального состояния и действий, которые можно выполнять с этим состоянием
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;