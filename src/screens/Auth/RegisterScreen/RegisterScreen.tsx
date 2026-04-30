import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch } from '@store/hooks';
import { setUser } from '@store/slices/authSlice';
import Input from '@components/common/Input/Input';
import Button from '@components/common/Button/Button';
import { registerSchema, type RegisterSchema } from './schema';
import { generateUserId } from '@utils/formatters';
import { styles } from './RegisterScreen.styles';

const RegisterScreen: React.FC = () => {
  const dispatch = useAppDispatch();

  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: yupResolver(registerSchema),
    mode: 'onBlur', // Validate on blur for better UX than on-change
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
    },
  });

  const onSubmit = useCallback(
    (data: RegisterSchema) => {
      dispatch(
        setUser({
          id: generateUserId(),
          name: data.name.trim(),
          email: data.email.trim().toLowerCase(),
          phone: data.phone.trim(),
          registeredAt: new Date().toISOString(),
        }),
      );
    },
    [dispatch],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Join the gallery and discover stunning photography.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Full Name"
                  placeholder="Zee Shan"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.name?.message}
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                  autoCapitalize="words"
                  textContentType="name"
                  testID="input-name"
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  ref={emailRef}
                  label="Email Address"
                  placeholder="zee@example.com"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                  keyboardType="email-address"
                  returnKeyType="next"
                  onSubmitEditing={() => phoneRef.current?.focus()}
                  textContentType="emailAddress"
                  testID="input-email"
                />
              )}
            />

            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  ref={phoneRef}
                  label="Phone Number"
                  placeholder="10 digits, numbers only"
                  value={value}
                  onChangeText={text => onChange(text.replace(/\D/g, ''))}
                  onBlur={onBlur}
                  error={errors.phone?.message}
                  keyboardType="number-pad"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  textContentType="telephoneNumber"
                  maxLength={10}
                  hint="Enter exactly 10 digits"
                  testID="input-phone"
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  ref={passwordRef}
                  label="Password"
                  placeholder="Min. 8 characters"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  isPassword
                  returnKeyType="done"
                  onSubmitEditing={handleSubmit(onSubmit)}
                  textContentType="newPassword"
                  hint="At least 8 characters with a letter and number"
                  testID="input-password"
                />
              )}
            />

            <Button
              label="Create Account"
              onPress={handleSubmit(onSubmit)}
              isLoading={isSubmitting}
              size="lg"
              style={styles.submitButton}
              testID="register-submit-button"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
