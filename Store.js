
import { configureStore } from "@reduxjs/toolkit"
import reducer from "./TodoComponents/TodoSlice"
import { persistReducer, persistStore } from "redux-persist"
import storage from "redux-persist/lib/storage";

const persistConfig = {
    key: 'root',
    storage
}
const persistedReducer = persistReducer(persistConfig, reducer)

export const store = configureStore({
    reducer: {
        todoreducer: persistedReducer,
    }
})

export const persistor = persistStore(store)