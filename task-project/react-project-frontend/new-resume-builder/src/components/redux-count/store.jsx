import { configureStore } from "@reduxjs/toolkit";
import listSlice from '../redux-count/listSlice';
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
    key:'root',
    storage,
}

const persistedReducer = persistReducer(persistConfig,listSlice )

const store = configureStore({
    reducer:{
        list: persistedReducer,
    }
});

export default store;