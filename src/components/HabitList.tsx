import React, { useState, useEffect } from "react";
import { NewHabitCard } from "./NewHabitCard";
import { HabitForm } from "./HabitForm";
import { DateSetting } from "./DateSetting";
import type { Habit } from "../types";

const STORAGE_KEY = "habit-streaks:v2";

const HabitList: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [viewDate, setViewDate] = useState<Date>(new Date());


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  const addHabit = (habit: Habit) => {
    setHabits(prev => [...prev, { ...habit, completions: [] }]);
  };

  const toggleCompletion = (id: string, date: Date) => {
    setHabits(prev =>
      prev.map(habit => {
        if (habit.id !== id) return habit;
        const dateStr = date.toISOString().split("T")[0];
        const exists = habit.completions.includes(dateStr);
        return {
          ...habit,
          completions: exists
            ? habit.completions.filter(d => d !== dateStr)
            : [...habit.completions, dateStr],
        };
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#ECF2F2] flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-white bg-black p-4 rounded-2xl">Habit Tracker</h1>

      <DateSetting viewDate={viewDate} setViewDate={setViewDate} />

      <HabitForm onAdd={addHabit} />

      <div className="grid gap-4 mt-6 w-full max-w-3xl">
        {habits.map(habit => (
          <NewHabitCard
            key={habit.id}
            habit={habit}
            viewDate={viewDate}
            onToggle={toggleCompletion}
          />
        ))}
      </div>
    </div>
  );
};

export default HabitList;
