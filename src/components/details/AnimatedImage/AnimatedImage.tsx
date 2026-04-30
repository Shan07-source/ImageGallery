import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import FastImage from 'react-native-fast-image';
import { Images } from '@assets/index';
import { ActivityIndicator } from 'react-native';

interface AnimatedImageProps {
  uri?: string;
  width: number;
  height: number;
  testID?: string;
  onPress?: () => void;
}

const AnimatedImage: React.FC<AnimatedImageProps> = ({
  uri,
  width,
  height,
  testID,
  onPress,
}) => {
  const scale = useSharedValue(0.85);
  const opacity = useSharedValue(0);

  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(!!uri);

  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: 300,
      easing: Easing.out(Easing.quad),
    });

    scale.value = withSpring(1, {
      damping: 14,
      stiffness: 120,
      mass: 0.8,
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const showFallback = !uri || hasError;
  const isPressable = !showFallback && !!onPress;

  const ImageContent = (
    <View style={styles.flex}>
      {showFallback ? (
        <Image
          source={Images.noImage}
          style={styles.image}
          resizeMode="contain"
        />
      ) : (
        <>
          <FastImage
            style={styles.image}
            source={{
              uri,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            resizeMode={FastImage.resizeMode.cover}
            onLoadStart={() => setIsLoading(true)}
            onLoadEnd={() => setIsLoading(false)}
            onError={() => {
              setHasError(true);
              setIsLoading(false);
            }}
          />

          {isLoading && (
            <View style={styles.loader}>
              <ActivityIndicator size="small" />
            </View>
          )}
        </>
      )}
    </View>
  );

  return (
    <Animated.View
      style={[
        {
          width,
          height,
        },
        animatedStyle,
      ]}
      testID={testID ?? 'animated-image'}
    >
      {isPressable ? (
        <Pressable onPress={onPress} style={styles.flex}>
          {ImageContent}
        </Pressable>
      ) : (
        <View style={styles.flex}>{ImageContent}</View>
      )}
    </Animated.View>
  );
};

export default AnimatedImage;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loader: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)', // optional overlay
  },
});
