import type { Metadata } from "next";
import { WorkoutProvider } from "./context/WorkoutContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gym Tracker",
  description: "Track your fitness journey",
};

// Root layout wraps entire app with state management provider
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <WorkoutProvider>{children}</WorkoutProvider>
      </body>
    </html>
  );
}
