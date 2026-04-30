import { configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  // internal redux-persist action types used for middleware config
} from 'redux-persist';
import rootReducer from './rootReducer';
import { persistedReducer } from './persistConfig';

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Redux-persist dispatches non-serializable actions during rehydration
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER], // Prevents warnings/errors for redux-persist internal actions
      },
    }),

  devTools: __DEV__,
});

export const persistor = persistStore(store); // restores saved Redux state on app launch

// TYPES
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
