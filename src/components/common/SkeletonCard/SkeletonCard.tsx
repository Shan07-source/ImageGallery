import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { styles } from './SkeletonCard.styles';

interface SkeletonCardProps {
  testID?: string;
}

const SkeletonCard: React.FC<SkeletonCardProps> = ({ testID }) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 0.85],
  });

  return (
    <Animated.View
      style={[styles.card, { opacity }]}
      testID={testID ?? 'skeleton-card'}
    >
      <View style={styles.image} />
      <View style={styles.textLine} />
      <View style={styles.textLineShort} />
    </Animated.View>
  );
};

export default React.memo(SkeletonCard);
