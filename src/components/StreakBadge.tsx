import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontSize, Spacing, BorderRadius } from '../constants/theme';
import { useThemeColors } from '../hooks/useColorScheme';

interface StreakBadgeProps {
  current: number;
  best: number;
  color: string;
  size?: 'compact' | 'large';
}

export function StreakBadge({ current, best, color, size = 'compact' }: StreakBadgeProps) {
  const colors = useThemeColors();
  const isLarge = size === 'large';

  return (
    <View style={styles.container}>
      <View style={styles.streakRow}>
        <Text
          style={[
            styles.streakNumber,
            {
              color,
              fontSize: isLarge ? FontSize.hero : FontSize.xxl,
            },
          ]}
        >
          {current}
        </Text>
        <Text style={[styles.fireEmoji, { fontSize: isLarge ? 32 : 20 }]}>
          {current > 0 ? '🔥' : ''}
        </Text>
      </View>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        {current === 1 ? 'day streak' : 'day streak'}
      </Text>
      {best > 0 && (
        <Text style={[styles.bestLabel, { color: colors.textTertiary }]}>
          Best: {best} {best === 1 ? 'day' : 'days'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  streakNumber: {
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  fireEmoji: {},
  label: {
    fontSize: FontSize.sm,
    fontWeight: '500',
    marginTop: -2,
  },
  bestLabel: {
    fontSize: FontSize.xs,
    marginTop: Spacing.xs,
  },
});
