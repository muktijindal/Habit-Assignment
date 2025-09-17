export type HabitType = "daily" | "weekly";

export interface Habit {
  id: string;
  name: string;
  type: HabitType;
  goal?: number;
  completions: string[];
}
