import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useRoute } from '@react-navigation/native';
import { useAppSelector } from '@store/hooks';
import { selectPhotoById } from '@store/slices/gallerySlice';
import { useDeviceDetails } from '@hooks/useDeviceDetails';
import AnimatedImage from '@components/details/AnimatedImage/AnimatedImage';
import LikeButton from '@components/gallery/LikeButton/LikeButton';
import ErrorView from '@components/common/ErrorView/ErrorView';
import type { ImageDetailsRouteProp } from '../../types/navigation.types';
import { styles } from './ImageDetailsScreen.styles';
import { colors } from '@theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_WIDTH * 0.75;

const ImageDetailsScreen: React.FC = () => {
  const route = useRoute<ImageDetailsRouteProp>();
  const { photoId } = route.params;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const photo = useAppSelector(selectPhotoById(photoId));
  const { details: deviceDetails, isLoading: isDeviceLoading } =
    useDeviceDetails();

  // Content entrance animation — slides up and fades in
  const contentTranslateY = useSharedValue(24);
  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    // Delay content animation until after image starts loading
    contentTranslateY.value = withDelay(
      180,
      withTiming(0, { duration: 400, easing: Easing.out(Easing.quad) }),
    );
    contentOpacity.value = withDelay(
      180,
      withTiming(1, { duration: 400, easing: Easing.out(Easing.quad) }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: contentTranslateY.value }],
    opacity: contentOpacity.value,
  }));

  if (!photo) {
    return (
      <ErrorView message="Photo not found. Please go back and try again." />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces
      >
        <AnimatedImage
          uri={photo.url}
          width={SCREEN_WIDTH}
          height={IMAGE_HEIGHT}
          onPress={() => {
            setSelectedImage(photo.url);
            setModalVisible(true);
          }}
        />
        <View style={styles.likeImageContainer}>
          <LikeButton
            photoId={photo.id}
            likeCount={photo.likes}
            size="md"
            showCount
          />
        </View>

        <ImageModal
          key={selectedImage}
          visible={modalVisible}
          uri={selectedImage || ''}
          onClose={() => setModalVisible(false)}
        />

        <Animated.View style={[styles.contentContainer, contentAnimatedStyle]}>
          <View style={styles.titleRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.title}>{photo.title}</Text>
              <Text style={styles.author}>by {photo.author}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>About</Text>
            <Text style={styles.description}>{photo.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Device Info</Text>
            {isDeviceLoading ? (
              <ActivityIndicator
                size="small"
                color={colors.accent}
                style={styles.deviceLoader}
              />
            ) : deviceDetails ? (
              <View style={styles.deviceCard}>
                <DeviceRow
                  label="Device"
                  value={`${deviceDetails.manufacturer} ${deviceDetails.model}`}
                />
                <DeviceRow label="OS" value={deviceDetails.osVersion} />
                <DeviceRow
                  label="App Version"
                  value={deviceDetails.appVersion}
                />
                <DeviceRow
                  label="Battery"
                  value={
                    deviceDetails.batteryLevel >= 0
                      ? `${deviceDetails.batteryLevel}% ${
                          deviceDetails.isCharging ? '⚡ Charging' : ''
                        }`
                      : 'Unavailable'
                  }
                />
                <DeviceRow
                  label="Screen"
                  value={`${deviceDetails.screenWidth} × ${deviceDetails.screenHeight}px`}
                />
                <DeviceRow
                  label="Device ID"
                  value={deviceDetails.deviceId}
                  isLast
                />
              </View>
            ) : (
              <Text style={styles.deviceUnavailable}>
                Device information unavailable on this platform.
              </Text>
            )}
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Sub-component

interface DeviceRowProps {
  label: string;
  value: string;
  isLast?: boolean;
}

const DeviceRow: React.FC<DeviceRowProps> = ({ label, value, isLast }) => (
  <View style={[deviceRowStyles.row, !isLast && deviceRowStyles.rowBorder]}>
    <Text style={deviceRowStyles.label}>{label}</Text>
    <Text style={deviceRowStyles.value} numberOfLines={1}>
      {value}
    </Text>
  </View>
);

import { StyleSheet } from 'react-native';
import { spacing } from '@theme/spacing';
import { typography } from '@theme/typography';
import ImageModal from '@components/details/ImageModal';

const deviceRowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textMuted,
    flex: 1,
  },
  value: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    flex: 2,
    textAlign: 'right',
  },
});

export default ImageDetailsScreen;
