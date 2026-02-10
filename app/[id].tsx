import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '../src/hooks/useHabits';
import { useThemeColors } from '../src/hooks/useColorScheme';
import { StreakBadge } from '../src/components/StreakBadge';
import { HabitCalendar } from '../src/components/HabitCalendar';
import {
  Spacing,
  FontSize,
  BorderRadius,
} from '../src/constants/theme';
import { getCompletionRate } from '../src/utils/dates';

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { habits, toggleToday, deleteHabit, loaded } = useHabits();
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const habit = habits.find((h) => h.id === id);

  if (!loaded) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!habit) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFound, { color: colors.textSecondary }]}>
          Habit not found
        </Text>
      </View>
    );
  }

  const rate7 = getCompletionRate(habit.completedDates, 7);
  const rate30 = getCompletionRate(habit.completedDates, 30);

  const handleDelete = () => {
    Alert.alert(
      'Delete Habit',
      `Are you sure you want to delete "${habit.emoji} ${habit.name}"? This will remove all streak data.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteHabit(habit.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + Spacing.xl },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View
          style={[
            styles.emojiCircle,
            { backgroundColor: habit.color + '20' },
          ]}
        >
          <Text style={styles.emoji}>{habit.emoji}</Text>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>{habit.name}</Text>

        {/* Today toggle */}
        <Pressable
          onPress={() => toggleToday(habit.id)}
          style={[
            styles.todayButton,
            {
              backgroundColor: habit.isCompletedToday
                ? habit.color
                : 'transparent',
              borderColor: habit.isCompletedToday
                ? habit.color
                : colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.todayButtonText,
              {
                color: habit.isCompletedToday ? '#FFFFFF' : colors.text,
              },
            ]}
          >
            {habit.isCompletedToday ? '✓ Done Today' : 'Mark Complete'}
          </Text>
        </Pressable>
      </View>

      {/* Streak badge */}
      <View style={[styles.streakSection, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <StreakBadge
          current={habit.currentStreak}
          best={habit.bestStreak}
          color={habit.color}
          size="large"
        />
      </View>

      {/* Stats grid */}
      <View style={styles.statsGrid}>
        <StatCard
          label="7-Day Rate"
          value={`${rate7}%`}
          colors={colors}
        />
        <StatCard
          label="30-Day Rate"
          value={`${rate30}%`}
          colors={colors}
        />
        <StatCard
          label="Total Days"
          value={String(habit.totalCompleted)}
          colors={colors}
        />
        <StatCard
          label="Best Streak"
          value={String(habit.bestStreak)}
          colors={colors}
        />
      </View>

      {/* Calendar */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Calendar
        </Text>
        <HabitCalendar
          completedDates={habit.completedDates}
          color={habit.color}
        />
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <Pressable
          onPress={() => router.push(`/edit/${habit.id}`)}
          style={[styles.actionButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <Text style={[styles.actionButtonText, { color: colors.text }]}>
            ✏️ Edit Habit
          </Text>
        </Pressable>

        <Pressable
          onPress={handleDelete}
          style={[styles.actionButton, { backgroundColor: colors.dangerLight, borderColor: colors.danger + '30' }]}
        >
          <Text style={[styles.actionButtonText, { color: colors.danger }]}>
            🗑️ Delete Habit
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function StatCard({
  label,
  value,
  colors,
}: {
  label: string;
  value: string;
  colors: ReturnType<typeof useThemeColors>;
}) {
  return (
    <View style={[statStyles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[statStyles.value, { color: colors.text }]}>{value}</Text>
      <Text style={[statStyles.label, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '45%',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  value: {
    fontSize: FontSize.lg,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: FontSize.xs,
    fontWeight: '500',
    marginTop: 2,
  },
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFound: {
    fontSize: FontSize.md,
  },
  content: {
    padding: Spacing.md,
    gap: Spacing.lg,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  emojiCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 40,
  },
  name: {
    fontSize: FontSize.xl,
    fontWeight: '800',
  },
  todayButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
  },
  todayButtonText: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  streakSection: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
  actions: {
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  actionButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: FontSize.md,
    fontWeight: '600',
  },
});
