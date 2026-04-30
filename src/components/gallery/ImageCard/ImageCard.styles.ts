import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '@theme/colors';
import { spacing } from '@theme/spacing';
import { typography } from '@theme/typography';
import { borderRadius, shadows } from '@theme/index';

const { width } = Dimensions.get('window');
export const CARD_SIZE = (width - spacing.base * 3) / 2;

export const styles = StyleSheet.create({
  container: {
    margin: spacing.xs,
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
    overflow: 'hidden',
    ...shadows.sm,
  },
  image: {
    width: '100%',
    height: CARD_SIZE,
    backgroundColor: colors.shimmerBase,
  },
  infoContainer: {
    padding: spacing.sm,
  },
  title: {
    ...typography.labelMedium,
    color: colors.textPrimary,
    marginBottom: spacing.xxs,
  },
  author: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  footer: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: spacing.md,
    padding: spacing.xxs,
    paddingHorizontal: spacing.sm,
    position: 'absolute',
    alignContent: 'center',
    alignItems: 'center',
    top: 5,
    right: 5,
  },
  imageWrapper: {
    position: 'relative',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)', // optional fade effect
  },
});
