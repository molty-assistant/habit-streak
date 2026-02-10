import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import {
  Spacing,
  FontSize,
  BorderRadius,
} from '../constants/theme';
import { useThemeColors } from '../hooks/useColorScheme';
import { getDaysInMonth, getFirstDayOfWeek } from '../utils/dates';

interface HabitCalendarProps {
  completedDates: string[];
  color: string;
}

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function HabitCalendar({ completedDates, color }: HabitCalendarProps) {
  const colors = useThemeColors();
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth() + 1);

  const completedSet = useMemo(() => new Set(completedDates), [completedDates]);

  const days = useMemo(
    () => getDaysInMonth(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const firstDayOffset = useMemo(
    () => getFirstDayOfWeek(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const goToPrevMonth = () => {
    if (viewMonth === 1) {
      setViewMonth(12);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 12) {
      setViewMonth(1);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const completedThisMonth = days.filter((d) => completedSet.has(d)).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={goToPrevMonth} hitSlop={12}>
          <Text style={[styles.navButton, { color: colors.textSecondary }]}>‹</Text>
        </Pressable>
        <Text style={[styles.monthTitle, { color: colors.text }]}>
          {MONTH_NAMES[viewMonth - 1]} {viewYear}
        </Text>
        <Pressable onPress={goToNextMonth} hitSlop={12}>
          <Text style={[styles.navButton, { color: colors.textSecondary }]}>›</Text>
        </Pressable>
      </View>

      {/* Day labels */}
      <View style={styles.dayLabelsRow}>
        {DAY_LABELS.map((label, i) => (
          <View key={i} style={styles.dayCell}>
            <Text style={[styles.dayLabel, { color: colors.textTertiary }]}>
              {label}
            </Text>
          </View>
        ))}
      </View>

      {/* Calendar grid */}
      <View style={styles.grid}>
        {/* Empty cells for offset */}
        {Array.from({ length: firstDayOffset }).map((_, i) => (
          <View key={`empty-${i}`} style={styles.dayCell} />
        ))}

        {/* Day cells */}
        {days.map((dateStr) => {
          const day = parseInt(dateStr.split('-')[2], 10);
          const isCompleted = completedSet.has(dateStr);

          return (
            <View key={dateStr} style={styles.dayCell}>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: isCompleted
                      ? color
                      : colors.surfaceSecondary,
                  },
                ]}
              />
              <Text
                style={[
                  styles.dayNumber,
                  {
                    color: isCompleted ? colors.text : colors.textTertiary,
                    fontWeight: isCompleted ? '600' : '400',
                  },
                ]}
              >
                {day}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Summary */}
      <Text style={[styles.summary, { color: colors.textSecondary }]}>
        {completedThisMonth} / {days.length} days completed
      </Text>
    </View>
  );
}

const DOT_SIZE = 10;

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  navButton: {
    fontSize: 28,
    fontWeight: '300',
    paddingHorizontal: Spacing.sm,
  },
  monthTitle: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  dayLabelsRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    alignItems: 'center',
    paddingVertical: Spacing.xs,
    gap: 2,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
  dayNumber: {
    fontSize: 10,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  summary: {
    fontSize: FontSize.xs,
    textAlign: 'center',
    marginTop: Spacing.md,
  },
});
