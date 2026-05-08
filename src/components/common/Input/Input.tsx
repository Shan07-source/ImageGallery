import React, { forwardRef, useState } from 'react';
import {
  TextInput,
  Text,
  View,
  TouchableOpacity,
  type TextInputProps,
} from 'react-native';
import { styles } from './Input.styles';
import { colors } from '@theme/colors';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  error?: string;
  hint?: string;
  isPassword?: boolean;
  testID?: string;
}

const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, hint, isPassword, testID, ...textInputProps }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isSecure, setIsSecure] = useState(isPassword ?? false);

    const hasError = !!error;

    return (
      <View style={styles.container}>
        <Text style={styles.label} accessibilityLabel={label}>
          {label}
        </Text>

        <View
          style={[
            styles.inputWrapper,
            isFocused && styles.inputWrapperFocused,
            hasError && styles.inputWrapperError,
          ]}
        >
          <TextInput
            ref={ref}
            style={styles.input}
            placeholderTextColor={colors.textMuted}
            secureTextEntry={isSecure}
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            accessibilityLabel={label}
            accessibilityHint={hint}
            testID={
              testID ?? `input-${label.toLowerCase().replace(/\s/g, '-')}`
            }
            {...textInputProps}
          />

          {isPassword && (
            <TouchableOpacity
              onPress={() => setIsSecure(prev => !prev)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel={isSecure ? 'Show password' : 'Hide password'}
              style={styles.eyeButton}
            >
              <Text style={styles.eyeText}>{isSecure ? '👁️' : '🙈'}</Text>
            </TouchableOpacity>
          )}
        </View>

        {hasError && (
          <Text
            style={styles.errorText}
            accessibilityRole="alert"
            testID={`${(testID ?? label)
              .toLowerCase()
              .replace(/\s/g, '-')}-error`}
          >
            {error}
          </Text>
        )}

        {hint && !hasError && <Text style={styles.hint}>{hint}</Text>}
      </View>
    );
  },
);

Input.displayName = 'Input';

export default Input;
