"use client";

import { createContext, useContext, useState, useMemo, ReactNode } from "react";

// Type definition for individual workout
export type Workout = {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
};

// Type definition for context value
type WorkoutContextValue = {
  workouts: Workout[];
  addWorkout: (title: string, notes: string) => void;
  toggleWorkout: (id: string) => void;
  deleteWorkout: (id: string) => void;
};

// Create context for managing workout state globally
const WorkoutContext = createContext<WorkoutContextValue | null>(null);

// Provider component that wraps the application
export function WorkoutProvider({ children }: { children: ReactNode }) {
  // State to manage array of workouts
  const [workouts, setWorkouts] = useState<Workout[]>([
    { id: "1", title: "Back & Biceps", notes: "Pull-ups, rows, curls", completed: false },
    { id: "2", title: "Chest & Triceps", notes: "Bench, dips, pushdowns", completed: true },
  ]);

  // Add new workout to the list
  const addWorkout = (title: string, notes: string) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    
    const newWorkout: Workout = {
      id: Date.now().toString(),
      title: trimmedTitle,
      notes,
      completed: false,
    };
    setWorkouts([...workouts, newWorkout]);
  };

  // Toggle workout completion status
  const toggleWorkout = (id: string) => {
    setWorkouts(
      workouts.map((w) =>
        w.id === id ? { ...w, completed: !w.completed } : w
      )
    );
  };

  // Delete workout from the list
  const deleteWorkout = (id: string) => {
    setWorkouts(workouts.filter((w) => w.id !== id));
  };

  // Memoize context value to optimize performance
  const value = useMemo(
    () => ({ workouts, addWorkout, toggleWorkout, deleteWorkout }),
    [workouts]
  );

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
}

// Custom hook to access workout context
export function useWorkouts() {
  const ctx = useContext(WorkoutContext);
  if (!ctx) {
    throw new Error("useWorkouts must be used inside WorkoutProvider");
  }
  return ctx;
}
