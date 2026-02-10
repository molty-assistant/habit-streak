import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '../src/hooks/useHabits';
import { useThemeColors } from '../src/hooks/useColorScheme';
import { HabitCard } from '../src/components/HabitCard';
import { EmptyState } from '../src/components/EmptyState';
import { Spacing, FontSize, BorderRadius } from '../src/constants/theme';

export default function HomeScreen() {
  const { habits, loaded, toggleToday } = useHabits();
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  if (!loaded) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (habits.length === 0) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <EmptyState onAdd={() => router.push('/add')} />
        <FAB colors={colors} onPress={() => router.push('/add')} bottom={insets.bottom} />
      </View>
    );
  }

  const completedCount = habits.filter((h) => h.isCompletedToday).length;
  const totalStreakDays = habits.reduce((sum, h) => sum + h.currentStreak, 0);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 80 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary bar */}
        <View style={[styles.summary, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: colors.accent }]}>
              {completedCount}/{habits.length}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
              Today
            </Text>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: colors.success }]}>
              {totalStreakDays}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
              Total Streak Days
            </Text>
          </View>
        </View>

        {/* Habit list */}
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={() => toggleToday(habit.id)}
            onPress={() => router.push(`/${habit.id}`)}
          />
        ))}
      </ScrollView>

      <FAB colors={colors} onPress={() => router.push('/add')} bottom={insets.bottom} />
    </View>
  );
}

function FAB({
  colors,
  onPress,
  bottom,
}: {
  colors: ReturnType<typeof useThemeColors>;
  onPress: () => void;
  bottom: number;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.fab,
        {
          backgroundColor: colors.accent,
          bottom: Math.max(bottom, Spacing.md) + Spacing.md,
        },
      ]}
    >
      <Text style={styles.fabText}>+</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingTop: Spacing.md,
  },
  summary: {
    flexDirection: 'row',
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 32,
  },
  summaryNumber: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  summaryLabel: {
    fontSize: FontSize.xs,
    fontWeight: '500',
    marginTop: 2,
  },
  fab: {
    position: 'absolute',
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '600',
    marginTop: -1,
  },
});
