import React from "react";
import { clamp } from "../../utils/formatters";

export default function ActivityRing({ value, label, sublabel = "Score", size = "normal", color = "var(--track-red)" }) {
  const score = clamp(value);
  const strokeWidth = size === "small" ? 8 : 12;
  const radius = size === "small" ? 40 : 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`activity-ring-container ring-${size}`} style={{ "--ring-color": color }}>
      <svg
        className="activity-ring-svg"
        viewBox="0 0 140 140"
        width={size === "small" ? 90 : 130}
        height={size === "small" ? 90 : 130}
      >
        <circle
          className="activity-ring-bg"
          cx="70"
          cy="70"
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="activity-ring-progress"
          cx="70"
          cy="70"
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="activity-ring-center">
        <strong>{Math.round(score)}</strong>
        <span>{label}</span>
        {sublabel && <small>{sublabel}</small>}
      </div>
    </div>
  );
}
