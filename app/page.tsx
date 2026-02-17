"use client";

import Navbar from "./components/Navbar";
import Link from "next/link";

// Home page with welcome message and navigation
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="container">
        <div className="card">
          <h1>Welcome to Gym Tracker</h1>
          <p>Track your workouts and reach your fitness goals!</p>
          
          <div style={{ display: "flex", gap: "12px", marginTop: "20px", flexWrap: "wrap" }}>
            <Link href="/workouts" style={{ textDecoration: "none" }}>
              <button className="btn primary">View Workouts</button>
            </Link>
            <Link href="/profile" style={{ textDecoration: "none" }}>
              <button className="btn primary">View Profile</button>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
