import { startOfDay, startOfWeek, isSameDay, isSameWeek, subDays } from "date-fns";
import type { Habit } from "../types";

export function calculateDailyStreak(habit: Habit, today: Date) {
  let streak = 0;
  let d = startOfDay(today);

  while (true) {
    const done = habit.completions.some(date => isSameDay(new Date(date), d));
    if (done) {
      streak++;
      d = subDays(d, 1);
    } else break;
  }

  return streak;
}

export function calculateWeeklyStreak(habit: Habit, today: Date) {
  let streak = 0;
  let weekStart = startOfWeek(today, { weekStartsOn: 1 });

  while (true) {
    const completionsThisWeek = habit.completions.filter(date =>
      isSameWeek(new Date(date), weekStart, { weekStartsOn: 1 })
    ).length;

    if (completionsThisWeek >= (habit.goal ?? 1)) {
      streak++;
      weekStart = subDays(weekStart, 7);
    } else break;
  }

  return streak;
}

export function getLongestStreak(habit: Habit): number {
  if (habit.type === "daily") {
    // brute force longest daily streak
    const dates = habit.completions.map(d => startOfDay(new Date(d))).sort((a, b) => a.getTime() - b.getTime());
    let longest = 0, current = 0;

    for (let i = 0; i < dates.length; i++) {
      if (i === 0 || dates[i].getTime() - dates[i - 1].getTime() === 86400000) {
        current++;
      } else {
        current = 1;
      }
      longest = Math.max(longest, current);
    }
    return longest;
  }

  if (habit.type === "weekly") {
    // brute force longest weekly streak
    const weeks: string[] = [];
    habit.completions.forEach(d => {
      const week = startOfWeek(new Date(d), { weekStartsOn: 1 }).toISOString();
      if (!weeks.includes(week)) weeks.push(week);
    });

    weeks.sort();

    let longest = 0, current = 0;
    for (let i = 0; i < weeks.length; i++) {
      const weekStart = new Date(weeks[i]);
      const completionsThisWeek = habit.completions.filter(date =>
        isSameWeek(new Date(date), weekStart, { weekStartsOn: 1 })
      ).length;

      if (completionsThisWeek >= (habit.goal ?? 1)) {
        current++;
        longest = Math.max(longest, current);
      } else {
        current = 0;
      }
    }
    return longest;
  }

  return 0;
}
