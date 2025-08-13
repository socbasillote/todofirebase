
import { configureStore } from '@reduxjs/toolkit';
import authReducer from "../features/auth/authSlice"
import todosReducer from "../features/todos/todosSlice"
import settingsReducer from '../features/settings/settingsSlice'
import { firebaseSync } from './middleware/firebaseSync';


export const store = configureStore({
    reducer: {
        auth: authReducer,
        todos: todosReducer,
        settings: settingsReducer,
    },
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({ serializableCheck: false}).concat(firebaseSync),
});