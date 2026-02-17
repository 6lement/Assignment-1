"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";

// Profile page for managing user name and fitness goal
export default function ProfilePage() {
  const [name, setName] = useState("Clement");
  const [goal, setGoal] = useState("Hypertrophy");
  const hasName = name.trim().length > 0;

  return (
    <>
      <Navbar />
      <main className="container">
        <div className="card">
          <h1>Your Profile</h1>

          {/* Input fields for user information */}
          <div className="form">
            <input
              className="input"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="input"
              placeholder="Your fitness goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>

          {/* Conditional message based on user input */}
          {hasName ? (
            <p className="muted">
              Welcome, <strong>{name}</strong>! Your current goal is: <strong>{goal || "Not set"}</strong>.
            </p>
          ) : (
            <p className="muted">Enter your name above to get started.</p>
          )}
        </div>
      </main>
    </>
  );
}
