"use client";

import { useState } from "react";
import { useWorkouts } from "../context/WorkoutContext";
import Navbar from "../components/Navbar";

// Displays individual workout with toggle and delete functionality
function WorkoutItem({
  id,
  title,
  notes,
  completed,
  onToggle,
  onDelete,
}: {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className={`workoutItem ${completed ? "done" : ""}`}>
      <div className="workoutLeft">
        <h3>{title}</h3>
        {notes && <p className="muted">{notes}</p>}
      </div>

      <div className="workoutRight">
        <button className="btn" onClick={() => onToggle(id)}>
          {completed ? "Undo" : "Complete"}
        </button>
        <button className="btn danger" onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

// Workouts page with form to add workouts and list to display them
export default function WorkoutsPage() {
  const { workouts, addWorkout, toggleWorkout, deleteWorkout } = useWorkouts();
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");

  // Handle form submission for adding new workout
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("Please enter a workout title");
      return;
    }
    addWorkout(title, notes);
    setTitle("");
    setNotes("");
  };

  return (
    <>
      <Navbar />
      <main className="container">
        {/* Form to add new workout */}
        <div className="card">
          <h1>Add Workout</h1>
          <form onSubmit={handleAdd} className="form">
            <input
              className="input"
              type="text"
              placeholder="Workout title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="input"
              type="text"
              placeholder="Notes (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <button className="btn primary" type="submit">
              Add Workout
            </button>
          </form>
        </div>

        {/* Display workouts or empty state message */}
        <div className="list">
          <h2>Your Workouts ({workouts.length})</h2>
          {workouts.length === 0 ? (
            <p className="muted">No workouts yet. Create one to get started.</p>
          ) : (
            workouts.map((workout) => (
              <WorkoutItem
                key={workout.id}
                {...workout}
                onToggle={toggleWorkout}
                onDelete={deleteWorkout}
              />
            ))
          )}
        </div>
      </main>
    </>
  );
}
