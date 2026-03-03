import React, { useState } from "react";

export default function RepetitionExercise({ name }) {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>{name}</h2>

      <div style={styles.box}>
        <div style={styles.label}>Reps</div>
        <div style={styles.value}>{count}</div>
      </div>

      <div style={styles.row}>
        <button style={styles.primary} onClick={() => setCount((c) => c + 1)}>
          +1
        </button>
        <button style={styles.secondary} onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    maxWidth: 480,
    padding: 16,
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.06)",
  },
  heading: { marginTop: 0, marginBottom: 16 },
  box: {
    padding: 14,
    borderRadius: 12,
    background: "rgba(0,0,0,0.25)",
    marginBottom: 12,
  },
  label: { opacity: 0.8, fontSize: 12 },
  value: { fontSize: 40, fontWeight: 800, marginTop: 6 },
  row: { display: "flex", gap: 10 },
  primary: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
  },
  secondary: {
    padding: 12,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.25)",
    background: "transparent",
    color: "white",
    cursor: "pointer",
    fontWeight: 700,
  },
};