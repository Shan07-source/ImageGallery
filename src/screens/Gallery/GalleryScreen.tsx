import React, { useCallback, useEffect } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  Text,
  type ListRenderItemInfo,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import {
  setPhotos,
  setLoading,
  setError,
  selectPhotos,
  selectLoadingStatus,
  selectGalleryError,
} from '@store/slices/gallerySlice';
import { GET_PHOTOS } from '@api/apollo/queries/photos';
import { normalizePhotos } from '@api/types/normalizers';
import ImageCard from '@components/gallery/ImageCard/ImageCard';
import SkeletonCard from '@components/common/SkeletonCard/SkeletonCard';
import ErrorView from '@components/common/ErrorView/ErrorView';
import EmptyState from '@components/common/EmptyState/EmptyState';
import type { Photo, PhotosQueryResponse } from '../../types/photo.types';
import type { GalleryNavigationProp } from '../../types/navigation.types';
import { styles } from './GalleryScreen.styles';
import { colors } from '@theme/colors';
import { clearUser } from '@store/slices/authSlice';

const SKELETON_COUNT = 6;
const ITEM_HEIGHT = 220;

const GalleryScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const numColumns = width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const ITEM_SPACING = 12;
  const itemWidth = (width - ITEM_SPACING * (numColumns + 1)) / numColumns;

  const [hasMore, setHasMore] = React.useState(true);
  const [page, setPage] = React.useState(1);
  const LIMIT = 20;

  const dispatch = useAppDispatch();
  const navigation = useNavigation<GalleryNavigationProp>();

  const photos = useAppSelector(selectPhotos);
  const loadingStatus = useAppSelector(selectLoadingStatus);
  const errorMessage = useAppSelector(selectGalleryError);

  const { loading, fetchMore, refetch } = useQuery<PhotosQueryResponse>(
    GET_PHOTOS,
    {
      variables: { options: { paginate: { page: page, limit: LIMIT } } },
      notifyOnNetworkStatusChange: true,
      onCompleted(data) {
        const normalized = normalizePhotos(data.photos.data);
        if (page === 1) {
          dispatch(setPhotos(normalized));
        } else {
          dispatch(setPhotos([...photos, ...normalized]));
        }
        if (normalized.length < LIMIT) {
          setHasMore(false);
        }
      },
      onError(err) {
        dispatch(setError(err.message));
      },
    },
  );

  useEffect(() => {
    dispatch(setLoading(loading));
  }, [loading, dispatch]);

  const handleRefresh = useCallback(async () => {
    try {
      setPage(1);
      await refetch({
        options: { paginate: { page: 1, limit: LIMIT } },
      });
    } catch (e) {
      console.log('error refreshing', e);
    }
  }, [refetch]);

  const handleCardPress = useCallback(
    (photo: Photo) => {
      navigation.navigate('ImageDetails', { photoId: photo.id });
    },
    [navigation],
  );

  const keyExtractor = useCallback((item: Photo) => item.id, []);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Photo>) => (
      <ImageCard photo={item} onPress={handleCardPress} width={itemWidth} />
    ),
    [handleCardPress, itemWidth],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<Photo> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * Math.floor(index / numColumns),
      index,
    }),
    [numColumns],
  );

  const handleLogout = useCallback(() => {
    dispatch(clearUser());
  }, [dispatch]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || loading) return;

    const nextPage = page + 1;

    fetchMore({
      variables: {
        options: {
          paginate: {
            page: nextPage,
            limit: LIMIT,
          },
        },
      },
    });

    setPage(nextPage);
  }, [fetchMore, loading, page, hasMore]);

  const isInitialLoading = loadingStatus === 'loading' && photos.length === 0;
  if (isInitialLoading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.skeletonGrid}>
          {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <SkeletonCard key={`skeleton-${i}`} />
          ))}
        </View>
      </SafeAreaView>
    );
  }

  if (loadingStatus === 'failed' && photos.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ErrorView
          message={
            errorMessage ??
            'Failed to load images. Please check your connection.'
          }
          onRetry={handleRefresh}
        />
      </SafeAreaView>
    );
  }

  if (loadingStatus === 'succeeded' && photos.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <EmptyState
          title="No images found"
          message="Pull down to refresh and discover new photos."
          onAction={handleRefresh}
          actionLabel="Refresh"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <FlatList
        key={numColumns}
        data={photos}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={numColumns}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        getItemLayout={getItemLayout}
        removeClippedSubviews // Improves memory usage by unmounting items that are off-screen
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={8}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loadingStatus === 'loading' && photos.length > 0}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
        ListHeaderComponent={
          <>
            <Text style={styles.headerText}>
              {photos.length} {photos.length === 1 ? 'Photo' : 'Photos'}
            </Text>
            <View style={styles.logoutContainer}>
              <Text onPress={handleLogout} style={styles.logoutText}>
                🔐
              </Text>
            </View>
          </>
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
      />
    </SafeAreaView>
  );
};

export default GalleryScreen;
