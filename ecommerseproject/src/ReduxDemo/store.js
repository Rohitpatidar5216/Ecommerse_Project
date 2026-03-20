import { configureStore,combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // uses localStorage by default
import {rootReducer} from './rootReducer'; // Your root reducer file (e.g., combined reducers)

const persistConfig = {
  key: 'root', // Key for storage
  storage, // Default storage is localStorage
};
const rootReducer1 = combineReducers({
  root: rootReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer1);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
        serializableCheck: false,
    }),
});

const persistor = persistStore(store);
export default store