import React, { useState } from "react";
import {
  Activity,
  Calendar,
  ChevronDown,
  ChevronRight,
  Flame,
  Footprints,
  History,
  Scale,
  Sparkles,
  TrendingDown,
  Trophy,
  Utensils,
  Weight,
} from "lucide-react";
import { calculateScore, getEffectiveTargets, getStreak } from "../../utils/calculations";
import { formatDate, numberValue } from "../../utils/formatters";

export default function HistoryView({ records, profile }) {
  const [expandedDate, setExpandedDate] = useState(null);
  const targets = getEffectiveTargets(profile);
  const streak = getStreak(records);

  const toggleExpand = (date) => {
    setExpandedDate((prev) => (prev === date ? null : date));
  };

  return (
    <div className="history-view-content">
      {/* Top History Banner */}
      <section className="history-summary-banner glass-card">
        <div className="history-banner-stats">
          <div className="hist-stat-item">
            <div className="hist-stat-icon">
              <History size={20} />
            </div>
            <div>
              <strong>{records.length}</strong>
              <span>Days Recorded</span>
            </div>
          </div>

          <div className="hist-stat-item">
            <div className="hist-stat-icon flame">
              <Flame size={20} color="#e6402c" />
            </div>
            <div>
              <strong>{streak} Days</strong>
              <span>Active Streak</span>
            </div>
          </div>

          <div className="hist-stat-item">
            <div className="hist-stat-icon trophy">
              <Trophy size={20} color="var(--amber)" />
            </div>
            <div>
              <strong>{records.length > 5 ? "Gold Tier" : "Silver Tier"}</strong>
              <span>Athlete Status</span>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Compliance Visual Chart */}
      <section className="history-chart-card glass-card">
        <div className="card-heading-row">
          <div>
            <span className="eyebrow">Visual Analytics</span>
            <h3>Recent Activity Readiness</h3>
          </div>
          <Activity size={20} color="var(--volt)" />
        </div>

        {records.length === 0 ? (
          <div className="empty-history-box">
            <Sparkles size={32} color="var(--slate)" />
            <p>No records logged yet. Start by saving your first entry in the Track tab!</p>
          </div>
        ) : (
          <div className="visual-bars-container">
            {records.slice(0, 7).reverse().map((record) => {
              const score = calculateScore(record, targets).total;
              const dateLabel = new Intl.DateTimeFormat("en-IN", {
                weekday: "short",
                day: "numeric",
              }).format(new Date(`${record.date}T00:00:00`));

              return (
                <div key={record.date} className="bar-column">
                  <span className="bar-val-top">{score}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        height: `${score}%`,
                        backgroundColor:
                          score >= 80
                            ? "var(--sage)"
                            : score >= 55
                            ? "var(--volt)"
                            : "var(--track-red)",
                      }}
                    />
                  </div>
                  <span className="bar-date-label">{dateLabel}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Detailed Records Accordion List */}
      <section className="history-records-section">
        <div className="card-heading-row">
          <div>
            <span className="eyebrow">Detailed Logs</span>
            <h3>Saved Workout & Biometric Entries</h3>
          </div>
          <span className="section-count-badge">{records.length} Total</span>
        </div>

        <div className="history-entries-list">
          {records.length === 0 && (
            <div className="empty-history-box glass-card">
              <Calendar size={28} color="var(--slate)" />
              <p>Your saved transformation history will be organized here chronologically.</p>
            </div>
          )}

          {records.map((record) => {
            const scoreObj = calculateScore(record, targets);
            const isExpanded = expandedDate === record.date;

            return (
              <article
                key={record.date}
                className={`history-entry-card glass-card ${isExpanded ? "expanded" : ""}`}
              >
                <div
                  className="history-entry-summary"
                  onClick={() => toggleExpand(record.date)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="hist-entry-left">
                    <div className="hist-date-box">
                      <strong>{formatDate(record.date)}</strong>
                      <div className="hist-chips-line">
                        {record.weight && <span>{record.weight} kg</span>}
                        {record.waist && <span>{record.waist} cm waist</span>}
                        {record.steps && <span>{Number(record.steps).toLocaleString()} steps</span>}
                      </div>
                    </div>
                  </div>

                  <div className="hist-entry-right">
                    <div className="hist-score-badge">
                      <span className="score-num">{scoreObj.total}</span>
                      <span className="score-lbl">Score</span>
                    </div>
                    <div className={`expand-arrow ${isExpanded ? "rotate" : ""}`}>
                      <ChevronDown size={18} />
                    </div>
                  </div>
                </div>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div className="history-entry-details">
                    <div className="hist-detail-grid">
                      <div className="hist-metric-chip">
                        <span><Footprints size={14} /> Steps</span>
                        <strong>{record.steps || 0} / {targets.steps}</strong>
                      </div>
                      <div className="hist-metric-chip">
                        <span><Utensils size={14} /> Calories In</span>
                        <strong>{record.caloriesEaten || 0} kcal</strong>
                      </div>
                      <div className="hist-metric-chip">
                        <span><Flame size={14} /> Calories Burned</span>
                        <strong>{record.caloriesBurned || 0} kcal</strong>
                      </div>
                      <div className="hist-metric-chip">
                        <span><Activity size={14} /> Protein</span>
                        <strong>{record.protein || 0}g</strong>
                      </div>
                      <div className="hist-metric-chip">
                        <span><Activity size={14} /> Water</span>
                        <strong>{record.water || 0} Liters</strong>
                      </div>
                      <div className="hist-metric-chip">
                        <span><Activity size={14} /> Training</span>
                        <strong>{record.workoutMinutes || 0} mins</strong>
                      </div>
                    </div>

                    {record.notes && (
                      <div className="hist-notes-box">
                        <strong>Logged Notes:</strong>
                        <p>{record.notes}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
