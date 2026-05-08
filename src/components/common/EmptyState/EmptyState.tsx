import React from 'react';
import { View, Text } from 'react-native';
import Button from '../Button/Button';
import { styles } from './EmptyState.styles';

interface EmptyStateProps {
  title?: string;
  message?: string;
  onAction?: () => void;
  actionLabel?: string;
  icon?: string;
  testID?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Nothing here yet',
  message = 'Pull down to refresh and check for new content.',
  onAction,
  actionLabel = 'Refresh',
  icon = '📭',
  testID,
}) => (
  <View style={styles.container} testID={testID ?? 'empty-state-container'}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.message}>{message}</Text>
    {onAction && (
      <Button
        label={actionLabel}
        onPress={onAction}
        variant="ghost"
        style={styles.button}
      />
    )}
  </View>
);

export default EmptyState;
