import React from "react";
import { TrendingUp } from "lucide-react";

export default function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  tone = "orange",
  progress = null,
  trend = null,
}) {
  return (
    <article className={`stat-card tone-${tone} modern-stat-card`}>
      <div className="stat-card-top">
        <div className="stat-icon">
          <Icon size={19} />
        </div>
        {trend && (
          <span className="stat-trend">
            <TrendingUp size={12} /> {trend}
          </span>
        )}
      </div>

      <div className="stat-data">
        <strong className="stat-val">{value}</strong>
        <span className="stat-lbl">{label}</span>
        {hint && <small className="stat-hint">{hint}</small>}
      </div>

      {progress !== null && (
        <div className="stat-progress-bar">
          <div
            className="stat-progress-fill"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      )}
    </article>
  );
}
