import React, { useCallback } from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useImageLike } from '@hooks/useImageLike';
import { formatLikeCount } from '@utils/formatters';
import { colors } from '@theme/colors';
import { spacing } from '@theme/spacing';
import { typography } from '@theme/typography';

interface LikeButtonProps {
  photoId: string;
  likeCount: number;
  size?: 'sm' | 'md';
  showCount?: boolean;
  testID?: string;
}

const LikeButton: React.FC<LikeButtonProps> = ({
  photoId,
  likeCount,
  size = 'md',
  showCount = true,
  testID,
}) => {
  const { isLiked, handleLike } = useImageLike(photoId);
  const buttonScale = useSharedValue(1);

  const onPress = useCallback(() => {
    buttonScale.value = withSequence(
      withSpring(0.85, { damping: 10, stiffness: 400 }),
      withSpring(1.0, { damping: 8, stiffness: 300 }),
    );

    handleLike();
  }, [handleLike, buttonScale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const iconSize = size === 'sm' ? 16 : 20;
  const countStyle = size === 'sm' ? styles.countSm : styles.countMd;

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        onPress={onPress}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityRole="button"
        accessibilityLabel={isLiked ? 'Unlike photo' : 'Like photo'}
        accessibilityState={{ selected: isLiked }}
        testID={testID ?? `like-button-${photoId}`}
      >
        <Animated.View style={[styles.container, animatedStyle]}>
          <Text style={{ fontSize: iconSize }}>{isLiked ? '❤️' : '🤍'}</Text>
          {showCount && (
            <Text
              style={[styles.count, countStyle, isLiked && styles.countLiked]}
            >
              {formatLikeCount(likeCount)}
            </Text>
          )}
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  count: {
    ...typography.labelMedium,
    color: colors.textSecondary,
  },
  countSm: {
    fontSize: 11,
  },
  countMd: {
    fontSize: 13,
  },
  countLiked: {
    color: colors.like,
  },
});

export default React.memo(LikeButton);
