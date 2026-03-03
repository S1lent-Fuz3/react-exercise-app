import React, { useEffect, useRef, useState } from "react";

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatMMSS(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${pad2(minutes)}:${pad2(seconds)}`;
}

export default function DurationExercise({ name }) {
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsElapsed((s) => s + 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [isRunning]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setSecondsElapsed(0);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>{name}</h2>

      <div style={styles.box}>
        <div style={styles.label}>Time</div>
        <div style={styles.value}>{formatMMSS(secondsElapsed)}</div>
      </div>

      <div style={styles.row}>
        {!isRunning ? (
          <button style={styles.primary} onClick={start}>
            Start
          </button>
        ) : (
          <button style={styles.secondary} onClick={stop}>
            Stop
          </button>
        )}

        <button style={styles.secondary} onClick={reset}>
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
    flex: 1,
    padding: 12,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.25)",
    background: "transparent",
    color: "white",
    cursor: "pointer",
    fontWeight: 700,
  },
};