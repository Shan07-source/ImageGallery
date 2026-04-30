import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Pressable,
  StyleSheet,
  Dimensions,
  Text,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  useDerivedValue,
} from 'react-native-reanimated';

import { colors } from '@theme/colors';

const { width, height } = Dimensions.get('window');

interface ImageModalProps {
  visible: boolean;
  uri: string;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ visible, uri, onClose }) => {
  const [showModal, setShowModal] = useState(visible);

  const scale = useSharedValue(0.7);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      setShowModal(true);
    }
  }, [visible]);

  useDerivedValue(() => {
    if (visible) {
      scale.value = withTiming(1, { duration: 250 });
      opacity.value = withTiming(1, { duration: 200 });
    } else {
      scale.value = withTiming(0.7, { duration: 200 });
      opacity.value = withTiming(0, { duration: 180 }, finished => {
        if (finished) {
          runOnJS(setShowModal)(false);
        }
      });
    }
  }, [visible]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!showModal) return null;

  return (
    <Modal visible transparent animationType="none">
      {/* BACKDROP */}
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>

      {/* CONTENT */}
      <View style={styles.container}>
        <Pressable onPress={onClose} style={styles.closeButton} hitSlop={10}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>

        <Animated.Image
          source={{ uri }}
          style={[styles.image, imageStyle]}
          resizeMode="contain"
        />
      </View>
    </Modal>
  );
};

export default ImageModal;

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width,
    height: height * 0.85,
  },

  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
