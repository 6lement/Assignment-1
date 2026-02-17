"use client";

import Link from "next/link";

// Navigation component with links to all pages
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" style={{ textDecoration: "none" }}>
          <h2 className="nav-title">Gym Tracker</h2>
        </Link>
        
        <ul className="nav-links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/workouts">Workouts</Link></li>
          <li><Link href="/profile">Profile</Link></li>
        </ul>
      </div>
    </nav>
  );
}