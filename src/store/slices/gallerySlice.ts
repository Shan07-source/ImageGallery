import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Photo } from '../../types/photo.types';
import type { RootState } from '../index';

interface GalleryState {
  photos: Photo[];
  likedPhotoIds: string[];
  loadingStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastFetchedAt: number | null;
}

const initialState: GalleryState = {
  photos: [],
  likedPhotoIds: [],
  loadingStatus: 'idle',
  error: null,
  lastFetchedAt: null,
};

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    setPhotos(state, action: PayloadAction<Photo[]>) {
      state.photos = action.payload;
      state.loadingStatus = 'succeeded';
      state.error = null;
      state.lastFetchedAt = Date.now();
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loadingStatus = action.payload ? 'loading' : 'idle';
    },
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loadingStatus = 'failed';
    },
    toggleLike(state, action: PayloadAction<string>) {
      const id = action.payload;
      const idx = state.likedPhotoIds.indexOf(id);
      if (idx === -1) {
        state.likedPhotoIds.push(id);
      } else {
        state.likedPhotoIds.splice(idx, 1);
      }
    },
    updatePhotoLikes(
      state,
      action: PayloadAction<{ id: string; delta: number }>,
    ) {
      const photo = state.photos.find(p => p.id === action.payload.id);
      if (photo) {
        photo.likes = Math.max(0, photo.likes + action.payload.delta);
      }
    },
  },
});

// Actions
export const { setPhotos, setLoading, setError, toggleLike, updatePhotoLikes } =
  gallerySlice.actions;

// Selectors
export const selectPhotos = (state: RootState) => state.gallery.photos;
export const selectLikedIds = (state: RootState) => state.gallery.likedPhotoIds;
export const selectLoadingStatus = (state: RootState) =>
  state.gallery.loadingStatus;
export const selectGalleryError = (state: RootState) => state.gallery.error;

export const selectPhotoById = (id: string) => (state: RootState) =>
  state.gallery.photos.find(p => p.id === id);

export const selectIsLiked = (id: string) => (state: RootState) =>
  state.gallery.likedPhotoIds.includes(id);

export default gallerySlice.reducer;
