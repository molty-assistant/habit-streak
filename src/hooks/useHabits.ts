import { useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as Haptics from 'expo-haptics';
import { useStorage } from './useStorage';
import { STORAGE_KEY, DEFAULT_EMOJI, DEFAULT_COLOR } from '../constants/defaults';
import {
  getToday,
  calculateCurrentStreak,
  calculateBestStreak,
  isStreakAtRisk,
} from '../utils/dates';

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string;
  createdAt: string;
  completedDates: string[];
}

export interface HabitWithStats extends Habit {
  currentStreak: number;
  bestStreak: number;
  isCompletedToday: boolean;
  isAtRisk: boolean;
  totalCompleted: number;
}

export function useHabits() {
  const [habits, setHabits, loaded] = useStorage<Habit[]>(STORAGE_KEY, []);

  const habitsWithStats: HabitWithStats[] = useMemo(
    () =>
      habits.map((habit) => {
        const currentStreak = calculateCurrentStreak(habit.completedDates);
        const bestStreak = calculateBestStreak(habit.completedDates);
        const today = getToday();
        const isCompletedToday = habit.completedDates.includes(today);
        const atRisk = isStreakAtRisk(habit.completedDates);
        return {
          ...habit,
          currentStreak,
          bestStreak,
          isCompletedToday,
          isAtRisk: atRisk,
          totalCompleted: new Set(habit.completedDates).size,
        };
      }),
    [habits]
  );

  const addHabit = useCallback(
    async (name: string, emoji?: string, color?: string) => {
      const newHabit: Habit = {
        id: uuidv4(),
        name: name.trim(),
        emoji: emoji || DEFAULT_EMOJI,
        color: color || DEFAULT_COLOR,
        createdAt: new Date().toISOString(),
        completedDates: [],
      };
      await setHabits((prev) => [...prev, newHabit]);
      return newHabit;
    },
    [setHabits]
  );

  const updateHabit = useCallback(
    async (id: string, updates: Partial<Pick<Habit, 'name' | 'emoji' | 'color'>>) => {
      await setHabits((prev) =>
        prev.map((h) => (h.id === id ? { ...h, ...updates } : h))
      );
    },
    [setHabits]
  );

  const deleteHabit = useCallback(
    async (id: string) => {
      await setHabits((prev) => prev.filter((h) => h.id !== id));
    },
    [setHabits]
  );

  const toggleToday = useCallback(
    async (id: string) => {
      const today = getToday();
      await setHabits((prev) =>
        prev.map((h) => {
          if (h.id !== id) return h;
          const isCompleted = h.completedDates.includes(today);
          if (isCompleted) {
            // Un-complete: light tap
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
            return {
              ...h,
              completedDates: h.completedDates.filter((d) => d !== today),
            };
          } else {
            // Complete: satisfying heavy tap + success
            Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Success
            ).catch(() => {});
            return {
              ...h,
              completedDates: [...h.completedDates, today],
            };
          }
        })
      );
    },
    [setHabits]
  );

  const getHabitById = useCallback(
    (id: string): HabitWithStats | undefined => {
      return habitsWithStats.find((h) => h.id === id);
    },
    [habitsWithStats]
  );

  return {
    habits: habitsWithStats,
    loaded,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleToday,
    getHabitById,
  };
}
