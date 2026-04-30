import { StyleSheet } from 'react-native';
import { colors } from '@theme/colors';
import { spacing } from '@theme/spacing';
import { typography } from '@theme/typography';
import { borderRadius } from '@theme/index';

export const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
    flexDirection: 'row',
  },

  // Variants
  variant_primary: {
    backgroundColor: colors.accent,
  },
  variant_secondary: {
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  variant_ghost: {
    backgroundColor: colors.transparent,
  },
  variant_danger: {
    backgroundColor: colors.error,
  },

  // Sizes
  size_sm: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    minHeight: 36,
  },
  size_md: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.xl,
    minHeight: 48,
  },
  size_lg: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    minHeight: 56,
  },

  // State
  disabled: {
    opacity: 0.5,
  },

  // Label
  label: {
    ...typography.labelLarge,
    textAlign: 'center',
  },
  label_primary: {
    color: colors.white,
  },
  label_secondary: {
    color: colors.textPrimary,
  },
  label_ghost: {
    color: colors.accent,
  },
  label_danger: {
    color: colors.white,
  },

  labelSize_sm: {
    fontSize: 13,
  },
  labelSize_md: {
    fontSize: 15,
  },
  labelSize_lg: {
    fontSize: 17,
  },
});
