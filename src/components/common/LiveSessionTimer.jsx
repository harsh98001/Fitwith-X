import React, { useEffect, useState } from "react";
import { Flame, Pause, Play, RotateCcw, Sparkles, Timer } from "lucide-react";
import { numberValue } from "../../utils/formatters";

export default function LiveSessionTimer({ entry, setEntry, onSessionComplete }) {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => setSeconds((val) => val + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const minutes = Math.floor(seconds / 60);
  const display = `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const estBurn = Math.round(seconds * 0.14);

  function handleReset() {
    setRunning(false);
    setSeconds(0);
  }

  function finishSession() {
    setRunning(false);
    const addedMinutes = Math.max(1, minutes);
    const currentWorkout = numberValue(entry?.workoutMinutes);
    const currentBurn = numberValue(entry?.caloriesBurned);

    const updatedEntry = {
      ...entry,
      workoutMinutes: String(currentWorkout + addedMinutes),
      caloriesBurned: String(currentBurn + estBurn),
    };

    setEntry(updatedEntry);
    setSeconds(0);

    if (onSessionComplete) {
      onSessionComplete(updatedEntry);
    }
  }

  return (
    <article className="live-workout-card glass-card">
      <div className="live-glow-effect" />
      <div className="live-header">
        <div className="live-badge">
          <span className={`live-pulse-dot ${running ? "active" : ""}`} />
          {running ? "Workout in Progress" : "Live Session Ready"}
        </div>
        <span className="live-tag">
          <Sparkles size={13} /> Real-time tracking
        </span>
      </div>

      <div className="live-body">
        <div className="live-timer-dial">
          <Timer size={24} className="timer-icon-accent" />
          <strong className="live-time-display">{display}</strong>
          <span className="live-timer-sub">Active Stopwatch</span>
        </div>

        <div className="live-metrics-preview">
          <div className="live-metric-box">
            <span><Flame size={14} color="#e6402c" /> Est. Burn</span>
            <strong>{estBurn} <small>kcal</small></strong>
          </div>
          <div className="live-metric-box">
            <span><Timer size={14} color="#2fd3c6" /> Duration</span>
            <strong>{minutes} <small>mins</small></strong>
          </div>
        </div>
      </div>

      <div className="live-controls">
        <button
          className={`live-toggle-btn ${running ? "running" : "paused"}`}
          onClick={() => setRunning((prev) => !prev)}
          aria-label={running ? "Pause session" : "Start session"}
        >
          {running ? <Pause size={20} /> : <Play size={20} fill="currentColor" />}
          <span>{running ? "Pause" : "Start Workout"}</span>
        </button>

        {seconds > 0 && (
          <>
            <button className="icon-action-ghost" onClick={handleReset} title="Reset timer">
              <RotateCcw size={18} />
            </button>
            <button className="secondary-action small live-finish-btn" onClick={finishSession}>
              Log & Finish
            </button>
          </>
        )}
      </div>
    </article>
  );
}
