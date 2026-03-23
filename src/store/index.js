import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import weddingReducer from './slices/weddingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    wedding: weddingReducer,
    // Add other reducers here
  },
});

export default store;
