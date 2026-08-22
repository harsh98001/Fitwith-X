import React, { useState } from "react";
import {
  Activity,
  Apple,
  CalendarDays,
  Check,
  CheckCircle,
  Flame,
  Footprints,
  HeartPulse,
  Minus,
  Moon,
  Plus,
  Ruler,
  Save,
  Smile,
  Sparkles,
  Utensils,
  Weight,
  Zap,
} from "lucide-react";
import { calculateScore, getEffectiveTargets } from "../../utils/calculations";
import { formatDate, numberValue } from "../../utils/formatters";
import ActivityRing from "../common/ActivityRing";
import LiveSessionTimer from "../common/LiveSessionTimer";

const MOOD_OPTIONS = [
  { id: "Energized", label: "⚡ Energized", color: "var(--track-red)" },
  { id: "Strong", label: "💪 Strong & Focused", color: "var(--volt)" },
  { id: "Good", label: "😊 Good & Balanced", color: "var(--sage)" },
  { id: "Sore", label: "🩹 Muscle Sore", color: "var(--amber)" },
  { id: "Fatigued", label: "😴 Fatigued", color: "var(--sky)" },
];

export default function TrackingView({ entry, setEntry, onSave, records, profile }) {
  const [saveStatus, setSaveStatus] = useState(false);
  const targets = getEffectiveTargets(profile);
  const score = calculateScore(entry, targets);
  const latest = records[0];

  const setValue = (key) => (value) => {
    setEntry((current) => ({ ...current, [key]: value }));
  };

  const adjustNumeric = (key, delta, min = 0) => {
    const current = numberValue(entry[key]);
    const next = Math.max(min, Number((current + delta).toFixed(1)));
    setValue(key)(String(next));
  };

  function handleSaveRecord() {
    onSave();
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 2500);
  }

  return (
    <div className="tracking-view-content">
      {/* Live Session Timer */}
      <LiveSessionTimer entry={entry} setEntry={setEntry} />

      {/* Main Logging Form Card */}
      <div className="tracking-main-card glass-card">
        <div className="card-heading-row">
          <div>
            <span className="eyebrow">Daily Performance Input</span>
            <h2>Biometrics & Intake Logger</h2>
          </div>
          <div className="tracking-date-input-wrap">
            <CalendarDays size={16} />
            <input
              type="date"
              value={entry.date}
              onChange={(e) => setValue("date")(e.target.value)}
              className="tracking-date-picker"
            />
          </div>
        </div>

        {/* Form Fields Grid */}
        <div className="modern-form-grid">
          {/* Weight */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <Weight size={16} /> Body Weight
              </span>
              <div className="field-stepper">
                <button
                  type="button"
                  onClick={() => adjustNumeric("weight", -0.5)}
                  className="step-btn"
                >
                  <Minus size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => adjustNumeric("weight", 0.5)}
                  className="step-btn"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                step="0.1"
                placeholder="72.5"
                value={entry.weight}
                onChange={(e) => setValue("weight")(e.target.value)}
              />
              <span className="field-unit">kg</span>
            </div>
          </div>

          {/* Waist */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <Ruler size={16} /> Waist Circumference
              </span>
              <div className="field-stepper">
                <button
                  type="button"
                  onClick={() => adjustNumeric("waist", -0.5)}
                  className="step-btn"
                >
                  <Minus size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => adjustNumeric("waist", 0.5)}
                  className="step-btn"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                step="0.1"
                placeholder="81.0"
                value={entry.waist}
                onChange={(e) => setValue("waist")(e.target.value)}
              />
              <span className="field-unit">cm</span>
            </div>
          </div>

          {/* Chest */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <Ruler size={16} /> Chest Circumference
              </span>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                step="0.1"
                placeholder="98.0"
                value={entry.chest}
                onChange={(e) => setValue("chest")(e.target.value)}
              />
              <span className="field-unit">cm</span>
            </div>
          </div>

          {/* Hips */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <Ruler size={16} /> Hips Circumference
              </span>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                step="0.1"
                placeholder="95.0"
                value={entry.hips}
                onChange={(e) => setValue("hips")(e.target.value)}
              />
              <span className="field-unit">cm</span>
            </div>
          </div>

          {/* Steps */}
          <div className="modern-field-card highlight-border">
            <div className="field-head">
              <span className="field-lbl">
                <Footprints size={16} color="var(--volt)" /> Daily Steps
              </span>
              <small className="field-target-hint">Target: {targets.steps}</small>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                placeholder="8500"
                value={entry.steps}
                onChange={(e) => setValue("steps")(e.target.value)}
              />
              <span className="field-unit">steps</span>
            </div>
          </div>

          {/* Heart Rate */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <HeartPulse size={16} color="var(--track-red)" /> Resting Heartbeat
              </span>
              <small className="field-target-hint">Target: ~{targets.heartRate} bpm</small>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                placeholder="70"
                value={entry.heartRate}
                onChange={(e) => setValue("heartRate")(e.target.value)}
              />
              <span className="field-unit">bpm</span>
            </div>
          </div>

          {/* Calories Eaten */}
          <div className="modern-field-card highlight-border">
            <div className="field-head">
              <span className="field-lbl">
                <Utensils size={16} color="var(--amber)" /> Calories Eaten
              </span>
              <small className="field-target-hint">Budget: {targets.calories} kcal</small>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                placeholder="2100"
                value={entry.caloriesEaten}
                onChange={(e) => setValue("caloriesEaten")(e.target.value)}
              />
              <span className="field-unit">kcal</span>
            </div>
          </div>

          {/* Calories Burned */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <Flame size={16} color="var(--track-red)" /> Calories Burned (Active)
              </span>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                placeholder="450"
                value={entry.caloriesBurned}
                onChange={(e) => setValue("caloriesBurned")(e.target.value)}
              />
              <span className="field-unit">kcal</span>
            </div>
          </div>

          {/* Protein */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <Apple size={16} color="var(--sage)" /> Protein Consumed
              </span>
              <small className="field-target-hint">Target: {targets.protein}g</small>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                placeholder="150"
                value={entry.protein}
                onChange={(e) => setValue("protein")(e.target.value)}
              />
              <span className="field-unit">g</span>
            </div>
          </div>

          {/* Sleep */}
          <div className="modern-field-card">
            <div className="field-head">
              <span className="field-lbl">
                <Moon size={16} color="var(--sky)" /> Sleep Duration
              </span>
              <small className="field-target-hint">Target: {targets.sleep}h</small>
            </div>
            <div className="field-input-box">
              <input
                type="number"
                step="0.5"
                placeholder="7.5"
                value={entry.sleep}
                onChange={(e) => setValue("sleep")(e.target.value)}
              />
              <span className="field-unit">hours</span>
            </div>
          </div>
        </div>

        {/* Water Hydration Quick Logger */}
        <div className="water-quick-section">
          <div className="water-head">
            <div className="water-title">
              <Activity size={18} color="var(--sky)" />
              <strong>Hydration Tracker</strong>
              <span>
                Logged: {entry.water || "0"} / {targets.water} Liters
              </span>
            </div>
            <div className="water-pills-row">
              <button
                type="button"
                className="water-add-pill"
                onClick={() => adjustNumeric("water", 0.25)}
              >
                +250 ml
              </button>
              <button
                type="button"
                className="water-add-pill"
                onClick={() => adjustNumeric("water", 0.5)}
              >
                +500 ml
              </button>
              <button
                type="button"
                className="water-add-pill"
                onClick={() => adjustNumeric("water", 1.0)}
              >
                +1.0 Liter
              </button>
            </div>
          </div>
        </div>

        {/* Mood Selector */}
        <div className="mood-select-section">
          <label className="mood-label">
            <Smile size={16} /> How did your body feel today?
          </label>
          <div className="mood-pills-grid">
            {MOOD_OPTIONS.map((mood) => (
              <button
                key={mood.id}
                type="button"
                className={`mood-pill ${entry.mood === mood.id ? "active" : ""}`}
                style={{ "--mood-color": mood.color }}
                onClick={() => setValue("mood")(mood.id)}
              >
                {mood.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="notes-input-section">
          <label className="notes-lbl">
            <span>Workout notes, soreness, energy & meal details</span>
          </label>
          <textarea
            className="modern-textarea"
            rows="3"
            value={entry.notes || ""}
            onChange={(e) => setValue("notes")(e.target.value)}
            placeholder="e.g. Hit a new bench PR on 2nd set. Great pump, drank 3.5L water, zero knee soreness."
          />
        </div>

        {/* Save Button */}
        <button
          className={`primary-action full save-entry-btn ${saveStatus ? "saved" : ""}`}
          onClick={handleSaveRecord}
        >
          {saveStatus ? (
            <>
              <CheckCircle size={22} />
              <span>Saved to Database!</span>
            </>
          ) : (
            <>
              <Save size={20} />
              <span>Save & Calculate Daily Readiness</span>
            </>
          )}
        </button>
      </div>

      {/* Progress Strip Preview */}
      <div className="tracking-score-strip glass-card">
        <div className="strip-ring-item">
          <ActivityRing value={score.steps} label="Steps" size="small" color="var(--volt)" />
        </div>
        <div className="strip-ring-item">
          <ActivityRing value={score.protein} label="Protein" size="small" color="var(--track-red)" />
        </div>
        <div className="strip-ring-item">
          <ActivityRing value={score.water} label="Water" size="small" color="var(--sky)" />
        </div>
        <div className="strip-ring-item">
          <ActivityRing value={score.total} label="Score" size="small" color="var(--sage)" />
        </div>
      </div>

      {/* Last Saved Comparison */}
      {latest && (
        <article className="last-saved-banner glass-card">
          <div className="last-saved-head">
            <span className="eyebrow">Previous Entry</span>
            <strong>{formatDate(latest.date)}</strong>
          </div>
          <div className="last-saved-chips">
            <span>{latest.steps || 0} steps</span>
            <span>{latest.protein || 0}g protein</span>
            <span>{latest.caloriesEaten || 0} kcal</span>
            <span>{latest.weight ? `${latest.weight} kg` : "No weight"}</span>
          </div>
        </article>
      )}
    </div>
  );
}
