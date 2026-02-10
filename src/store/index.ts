import { configureStore } from '@reduxjs/toolkit';
import arReducer from './slices/arSlice';
import networkReducer from './slices/networkSlice';
import reportReducer from './slices/reportSlice';
import auditReducer from './slices/auditSlice';
import trainingReducer from './slices/trainingSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
  reducer: {
    ar: arReducer,
    network: networkReducer,
    report: reportReducer,
    audit: auditReducer,
    training: trainingReducer,
    settings: settingsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredPaths: ['ar.lastFrameTimestamp'],
        ignoredActions: ['ar/updateFrame'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
