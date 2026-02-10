/**
 * Pure date utility functions for streak calculation.
 * All dates use YYYY-MM-DD string format for storage/comparison.
 */

/** Get today's date as YYYY-MM-DD */
export function getToday(): string {
  return formatDate(new Date());
}

/** Format a Date object as YYYY-MM-DD */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Parse a YYYY-MM-DD string to a Date (at midnight local time) */
export function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/** Get yesterday's date as YYYY-MM-DD */
export function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return formatDate(d);
}

/** Subtract N days from a date string */
export function subtractDays(dateStr: string, n: number): string {
  const d = parseDate(dateStr);
  d.setDate(d.getDate() - n);
  return formatDate(d);
}

/** Add N days to a date string */
export function addDays(dateStr: string, n: number): string {
  const d = parseDate(dateStr);
  d.setDate(d.getDate() + n);
  return formatDate(d);
}

/**
 * Calculate current streak: consecutive days ending at today (or yesterday).
 * If today is completed, count backwards from today.
 * If today is not completed but yesterday is, count backwards from yesterday.
 * Otherwise, streak is 0.
 */
export function calculateCurrentStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0;

  const dateSet = new Set(completedDates);
  const today = getToday();
  const yesterday = getYesterday();

  let startDate: string;
  if (dateSet.has(today)) {
    startDate = today;
  } else if (dateSet.has(yesterday)) {
    startDate = yesterday;
  } else {
    return 0;
  }

  let streak = 0;
  let current = startDate;
  while (dateSet.has(current)) {
    streak++;
    current = subtractDays(current, 1);
  }

  return streak;
}

/**
 * Calculate the best (longest) streak ever from a list of completed dates.
 */
export function calculateBestStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0;

  const sorted = [...completedDates].sort();
  let best = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i++) {
    const prev = parseDate(sorted[i - 1]);
    const curr = parseDate(sorted[i]);
    const diffMs = curr.getTime() - prev.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      current++;
      best = Math.max(best, current);
    } else if (diffDays > 1) {
      current = 1;
    }
    // diffDays === 0 means duplicate, ignore
  }

  return best;
}

/**
 * Check if the user is at risk of breaking their streak.
 * Returns true if they have a streak >= 2 and haven't completed today yet.
 */
export function isStreakAtRisk(completedDates: string[]): boolean {
  const today = getToday();
  const dateSet = new Set(completedDates);

  if (dateSet.has(today)) return false;

  const yesterday = getYesterday();
  if (!dateSet.has(yesterday)) return false;

  // Count the streak ending at yesterday
  let streak = 0;
  let current = yesterday;
  while (dateSet.has(current)) {
    streak++;
    current = subtractDays(current, 1);
  }

  return streak >= 2;
}

/**
 * Get all days in a given month as YYYY-MM-DD strings.
 */
export function getDaysInMonth(year: number, month: number): string[] {
  const days: string[] = [];
  const daysInMonth = new Date(year, month, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(
      `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    );
  }
  return days;
}

/**
 * Get the day of week (0=Sunday, 6=Saturday) for the first day of a month.
 */
export function getFirstDayOfWeek(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay();
}

/**
 * Get total completed count.
 */
export function getTotalCompleted(completedDates: string[]): number {
  return new Set(completedDates).size;
}

/**
 * Get completion rate (percentage) for the last N days.
 */
export function getCompletionRate(completedDates: string[], days: number): number {
  const dateSet = new Set(completedDates);
  const today = getToday();
  let completed = 0;

  for (let i = 0; i < days; i++) {
    if (dateSet.has(subtractDays(today, i))) {
      completed++;
    }
  }

  return Math.round((completed / days) * 100);
}
