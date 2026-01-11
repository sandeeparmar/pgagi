import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from '@reduxjs/toolkit'
import preferencesReducer from './slices/preferencesSlice'
import contentReducer from './slices/contentSlice'
import favoritesReducer from './slices/favoritesSlice'
import uiReducer from './slices/uiSlice'
import userReducer from './slices/userSlice'
import authReducer from './slices/authSlice'
import { contentApi } from './api/contentApi'

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['preferences', 'favorites', 'ui', 'user', 'auth'],
}

const rootReducer = combineReducers({
  preferences: preferencesReducer,
  content: contentReducer,
  favorites: favoritesReducer,
  ui: uiReducer,
  user: userReducer,
  auth: authReducer,
  [contentApi.reducerPath]: contentApi.reducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(contentApi.middleware),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
