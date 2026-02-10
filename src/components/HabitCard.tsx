import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
} from 'react-native';
import {
  Spacing,
  FontSize,
  BorderRadius,
} from '../constants/theme';
import { useThemeColors } from '../hooks/useColorScheme';
import type { HabitWithStats } from '../hooks/useHabits';

interface HabitCardProps {
  habit: HabitWithStats;
  onToggle: () => void;
  onPress: () => void;
}

export function HabitCard({ habit, onToggle, onPress }: HabitCardProps) {
  const colors = useThemeColors();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const checkAnim = useRef(new Animated.Value(habit.isCompletedToday ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(checkAnim, {
      toValue: habit.isCompletedToday ? 1 : 0,
      useNativeDriver: true,
      tension: 50,
      friction: 7,
    }).start();
  }, [habit.isCompletedToday, checkAnim]);

  const handleToggle = () => {
    // Bounce animation
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 0.92,
        useNativeDriver: true,
        tension: 100,
        friction: 5,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 5,
      }),
    ]).start();
    onToggle();
  };

  const checkScale = checkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  return (
    <Pressable onPress={onPress}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: habit.isAtRisk ? colors.warning : colors.border,
            borderWidth: habit.isAtRisk ? 1.5 : 1,
          },
        ]}
      >
        {habit.isAtRisk && (
          <View style={[styles.riskBadge, { backgroundColor: colors.warningLight }]}>
            <Text style={[styles.riskText, { color: colors.warning }]}>
              ⚠️ Don't break your streak!
            </Text>
          </View>
        )}
        <View style={styles.row}>
          {/* Check button */}
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Pressable
              onPress={handleToggle}
              style={[
                styles.checkButton,
                {
                  backgroundColor: habit.isCompletedToday
                    ? habit.color
                    : 'transparent',
                  borderColor: habit.isCompletedToday
                    ? habit.color
                    : colors.border,
                },
              ]}
              hitSlop={8}
            >
              <Animated.Text
                style={[
                  styles.checkmark,
                  {
                    opacity: checkAnim,
                    transform: [{ scale: checkScale }],
                  },
                ]}
              >
                ✓
              </Animated.Text>
            </Pressable>
          </Animated.View>

          {/* Habit info */}
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={styles.emoji}>{habit.emoji}</Text>
              <Text
                style={[
                  styles.name,
                  {
                    color: colors.text,
                    textDecorationLine: habit.isCompletedToday
                      ? 'line-through'
                      : 'none',
                    opacity: habit.isCompletedToday ? 0.6 : 1,
                  },
                ]}
                numberOfLines={1}
              >
                {habit.name}
              </Text>
            </View>
          </View>

          {/* Streak */}
          <View style={styles.streakContainer}>
            <Text style={[styles.streakNumber, { color: habit.color }]}>
              {habit.currentStreak}
            </Text>
            {habit.currentStreak > 0 && (
              <Text style={styles.streakFire}>🔥</Text>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
  },
  riskBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
    alignSelf: 'flex-start',
  },
  riskText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  checkButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  emoji: {
    fontSize: 22,
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: '600',
    flex: 1,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  streakNumber: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  streakFire: {
    fontSize: 16,
  },
});
