import { StyleSheet } from 'react-native';
import { colors } from '@theme/colors';
import { spacing } from '@theme/spacing';
import { typography } from '@theme/typography';
import { borderRadius } from '@theme/index';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  contentContainer: {
    padding: spacing.base,
    paddingTop: spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.base,
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    lineHeight: 26,
  },
  author: {
    ...typography.bodySmall,
    color: colors.textMuted,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: spacing.base,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    ...typography.labelSmall,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  deviceCard: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  deviceLoader: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  deviceUnavailable: {
    ...typography.bodySmall,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  likeImageContainer: {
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
});
