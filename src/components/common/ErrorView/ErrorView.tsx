import React from 'react';
import { View, Text } from 'react-native';
import Button from '../Button/Button';
import { styles } from './ErrorView.styles';

interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
  testID?: string;
}

const ErrorView: React.FC<ErrorViewProps> = ({
  message = 'Something went wrong. Please try again.',
  onRetry,
  testID,
}) => (
  <View style={styles.container} testID={testID ?? 'error-view'}>
    <Text style={styles.icon}>⚠️</Text>
    <Text style={styles.title}>Oops!</Text>
    <Text style={styles.message}>{message}</Text>
    {onRetry && (
      <Button
        label="Try Again"
        onPress={onRetry}
        variant="secondary"
        style={styles.button}
        testID="error-retry-button"
      />
    )}
  </View>
);

export default ErrorView;
