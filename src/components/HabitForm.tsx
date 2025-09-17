import React, { useState } from "react";
import { v4 as uuid } from "uuid";
import type { Habit, HabitType } from "../types";

interface HabitFormProps {
  onAdd: (habit: Habit) => void;
}

export const HabitForm: React.FC<HabitFormProps> = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [type, setType] = useState<HabitType>("daily");
  const [goal, setGoal] = useState(3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      id: uuid(),
      name,
      type,
      goal: type === "weekly" ? goal : undefined,
      completions: []
    });

    setName("");
    setType("daily");
    setGoal(3);
  };

  return (
    <form onSubmit={handleSubmit}  className="flex gap-3 items-center bg-white p-4 rounded-lg shadow-md mt-4 w-full max-w-3xl">
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Habit name"
         className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select value={type} onChange={e => setType(e.target.value as HabitType)}  
       className="border rounded px-2 py-2">
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
      </select>
      {type === "weekly" && (
        <input
          type="number"
          value={goal}
          onChange={e => setGoal(parseInt(e.target.value))}
          min={1}
          placeholder="Goal per week"
                    className="w-20 border rounded px-2 py-2"
        />
      )}
      <button type="submit" 
       className="bg-black text-white px-4 py-2 rounded  transition">Add New Habit</button>
    </form>
  );
};
