// src/App.js
import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";

const EXERCISES = [
  { id: 1, name: "Push-ups", type: "repetition" },
  { id: 2, name: "Sit-ups", type: "repetition" },
  { id: 3, name: "Plank", type: "duration" },
  { id: 4, name: "Jump Rope", type: "duration" },
];

export default function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  // Screen 1: Menu
  if (!selectedExercise) {
    return (
      <div style={styles.page}>
        <h1 style={styles.title}>Exercise Tracker</h1>
        <p style={styles.subtitle}>Choose an exercise:</p>

        <div style={styles.grid}>
          {EXERCISES.map((ex) => (
            <button
              key={ex.id}
              style={styles.exerciseButton}
              onClick={() => setSelectedExercise(ex)}
            >
              <div style={{ fontWeight: 700 }}>{ex.name}</div>
              <div style={{ opacity: 0.8, fontSize: 12 }}>
                Type: {ex.type}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Screen 2: Exercise
  let exerciseComponent = null;
  if (selectedExercise.type === "repetition") {
    exerciseComponent = <RepetitionExercise name={selectedExercise.name} />;
  } else {
    exerciseComponent = <DurationExercise name={selectedExercise.name} />;
  }

  return (
    <div style={styles.page}>
      {exerciseComponent}

      {/* Optional: makes testing easier (not required by assignment) */}
      <button style={styles.backButton} onClick={() => setSelectedExercise(null)}>
        Back to Menu
      </button>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: 24,
    background: "#0b1220",
    color: "white",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
  },
  title: { margin: 0, fontSize: 28 },
  subtitle: { marginTop: 8, opacity: 0.85 },
  grid: {
    marginTop: 16,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 12,
    maxWidth: 720,
  },
  exerciseButton: {
    textAlign: "left",
    padding: 14,
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.06)",
    color: "white",
    cursor: "pointer",
  },
  backButton: {
    marginTop: 18,
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.2)",
    background: "transparent",
    color: "white",
    cursor: "pointer",
  },
};