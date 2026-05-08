import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { colors } from '@theme/colors';
import { styles } from './LoadingSpinner.styles';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'small' | 'large';
  fullScreen?: boolean;
  testID?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message,
  size = 'large',
  fullScreen = false,
  testID,
}) => (
  <View
    style={[styles.container, fullScreen && styles.fullScreen]}
    testID={testID ?? 'loading-spinner'}
  >
    <ActivityIndicator
      testID="spinner-indicator"
      size={size}
      color={colors.accent}
    />
    {message && <Text style={styles.message}>{message}</Text>}
  </View>
);

export default LoadingSpinner;
