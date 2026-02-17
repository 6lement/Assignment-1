"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [name, setName] = useState("Clement");
  const [goal, setGoal] = useState("Hypertrophy");

  return (
    <main className="container">
      <div className="card">
        <h1>Profile</h1>

        <div className="form">
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input" value={goal} onChange={(e) => setGoal(e.target.value)} />
        </div>

        <p className="muted">
          {name.trim()
            ? `Welcome, ${name}! Your current goal is: ${goal || "Not set"}.`
            : "Enter your name above."}
        </p>
      </div>
    </main>
  );
}
