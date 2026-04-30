import { Dimensions, StyleSheet } from 'react-native';
import { colors } from '@theme/colors';
import { spacing } from '@theme/spacing';
import { borderRadius } from '@theme/index';

const { width } = Dimensions.get('window');
const CARD_SIZE = (width - spacing.base * 3) / 2;

export const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    margin: spacing.xs,
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: CARD_SIZE,
    backgroundColor: colors.shimmerBase,
  },
  textLine: {
    height: 12,
    backgroundColor: colors.shimmerBase,
    borderRadius: borderRadius.xs,
    margin: spacing.sm,
    marginBottom: spacing.xs,
  },
  textLineShort: {
    height: 10,
    width: '60%',
    backgroundColor: colors.shimmerBase,
    borderRadius: borderRadius.xs,
    marginHorizontal: spacing.sm,
    marginBottom: spacing.sm,
  },
});
