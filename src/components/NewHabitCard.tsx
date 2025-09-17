import React from "react";
import { isSameDay, startOfWeek, endOfWeek, isWithinInterval } from "date-fns";
import type { Habit } from "../types";
import {
  calculateDailyStreak,
  calculateWeeklyStreak,
  getLongestStreak,
} from "../utils/streaks";

interface HabitCardProps {
  habit: Habit;
  viewDate: Date;
  onToggle: (id: string, date: Date) => void;
}

export const NewHabitCard: React.FC<HabitCardProps> = ({
  habit,
  viewDate,
  onToggle,
}) => {
  const todayDone = habit.completions.some((date) =>
    isSameDay(new Date(date), viewDate)
  );

  const currentStreak =
    habit.type === "daily"
      ? calculateDailyStreak(habit, viewDate)
      : calculateWeeklyStreak(habit, viewDate);

  const longest = getLongestStreak(habit);

  let weeklyProgress: string | null = null;
  if (habit.type === "weekly" && habit.goal) {
    const weekStart = startOfWeek(viewDate, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(viewDate, { weekStartsOn: 1 });

    const completedThisWeek = habit.completions.filter((date) =>
      isWithinInterval(new Date(date), { start: weekStart, end: weekEnd })
    ).length;

    const remaining = Math.max(0, habit.goal - completedThisWeek);

    weeklyProgress = `${completedThisWeek} per week goal done /  (${remaining} per week goal left )`;
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
  
      <div>
        <h3 className="text-lg font-semibold text-gray-800">{habit.name}</h3>
        <p className="text-sm text-gray-500">
          Type:{" "}
          {habit.type === "daily"
            ? "Daily"
            : `Weekly (goal ${habit.goal})`}
        </p>
        <p className="text-sm mt-1">Current streak: {currentStreak}</p>
        <p className="text-sm">Longest streak: {longest}</p>

        {weeklyProgress && (
          <p className="text-sm text-blue-600 font-medium mt-1">
            {weeklyProgress}
          </p>
        )}
      </div>


      <button
        onClick={() => onToggle(habit.id, viewDate)}
        className={`px-4 py-2 rounded font-medium ${
          todayDone
            ? "bg-green-500 text-white "
            : "bg-gray-200 "
        }`}
      >
        {todayDone ? "Unmark" : "Mark Done"}
      </button>
    </div>
  );
};
