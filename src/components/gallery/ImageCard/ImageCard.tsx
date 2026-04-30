import React, { useCallback, useState } from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';
import FastImage from 'react-native-fast-image';
import LikeButton from '../LikeButton/LikeButton';
import { styles } from './ImageCard.styles';
import type { Photo } from '../../../types/photo.types';
import { truncateText } from '@utils/formatters';
import { Images } from '@assets/index';

interface ImageCardProps {
  width: number;
  photo: Photo;
  onPress: (photo: Photo) => void;
  testID?: string;
}

const ImageCard: React.FC<ImageCardProps> = ({
  width,
  photo,
  onPress,
  testID,
}) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const handlePress = useCallback(() => {
    onPress(photo);
  }, [onPress, photo]);

  const shouldShowFallback = !photo?.url || error;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={handlePress}
      style={[styles.container, { width }]}
      accessibilityRole="button" // Improves accessibility (screen readers treat it as button)
      accessibilityLabel={`View ${photo.title} by ${photo.author}`} // Spoken description for accessibility tools
      testID={testID ?? `image-card-${photo.id}`} // Unique ID for automated testing
    >
      <View style={styles.imageWrapper}>
        <FastImage
          style={styles.image}
          source={
            shouldShowFallback
              ? Images.noImage
              : // If image is missing or broken → show local placeholder
                {
                  uri: photo.url,
                  priority: FastImage.priority.normal,
                  cache: FastImage.cacheControl.immutable,
                }
          }
          resizeMode={FastImage.resizeMode.cover}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          onError={() => {
            setError(true);
            setLoading(false);
          }}
        />
        {loading && !shouldShowFallback && (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="small" color="#999" />
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {truncateText(photo.title, 40)}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {photo.author}
        </Text>
      </View>
      <View style={styles.footer}>
        <LikeButton
          photoId={photo.id}
          likeCount={photo.likes}
          size="sm"
          showCount
        />
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(ImageCard);
