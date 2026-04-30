import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import {
  toggleLike,
  updatePhotoLikes,
  selectIsLiked,
} from '@store/slices/gallerySlice';

interface UseImageLikeReturn {
  isLiked: boolean;
  handleLike: () => void;
}

export function useImageLike(photoId: string): UseImageLikeReturn {
  const dispatch = useAppDispatch();
  const isLiked = useAppSelector(selectIsLiked(photoId));

  const handleLike = useCallback(() => {
    const delta = isLiked ? -1 : 1;
    dispatch(toggleLike(photoId));
    dispatch(updatePhotoLikes({ id: photoId, delta }));
  }, [dispatch, photoId, isLiked]);

  return { isLiked, handleLike };
}
