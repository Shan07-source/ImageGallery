import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import galleryReducer from './slices/gallerySlice';
import deviceReducer from './slices/deviceSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  gallery: galleryReducer,
  device: deviceReducer,
});

export default rootReducer;
