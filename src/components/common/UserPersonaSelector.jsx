import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  Dumbbell,
  Layers,
  Sparkles,
  Target,
  UserCheck,
  Users,
} from "lucide-react";
import {
  FITNESS_GOALS,
  FITNESS_LEVELS,
  PRESET_USERS,
  WORKOUT_SPLITS,
} from "../../constants/fitnessData";

export default function UserPersonaSelector({
  profile,
  onUpdateProfile,
  compact = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("goals"); // 'goals' | 'splits' | 'presets'

  const currentGoal =
    FITNESS_GOALS.find(
      (g) => g.name.toLowerCase() === (profile?.goal || "").toLowerCase() || g.id === profile?.goal
    ) || FITNESS_GOALS[0];

  function handleSelectGoal(goal) {
    onUpdateProfile({
      ...profile,
      goal: goal.name,
    });
  }

  function handleSelectLevel(levelId) {
    onUpdateProfile({
      ...profile,
      fitnessLevel: levelId,
    });
  }

  function handleSelectSplit(splitId) {
    onUpdateProfile({
      ...profile,
      workoutSplit: splitId,
    });
  }

  function handleSelectPreset(preset) {
    onUpdateProfile({
      ...profile,
      name: preset.name,
      age: preset.age,
      goal: preset.goal,
      fitnessLevel: preset.fitnessLevel,
      workoutSplit: preset.workoutSplit,
      dietPreference: preset.dietPreference,
    });
    setIsOpen(false);
  }

  return (
    <div className={`persona-selector-root ${compact ? "compact" : ""}`}>
      <button
        className="persona-dropdown-trigger glass-pill"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <div className="persona-trigger-badge" style={{ backgroundColor: currentGoal.color }}>
          <Target size={14} color="#0a0c11" />
        </div>
        <div className="persona-trigger-text">
          <span className="persona-trigger-label">Active Mode</span>
          <strong className="persona-trigger-value">{currentGoal.name}</strong>
        </div>
        <ChevronDown size={16} className={`chevron-icon ${isOpen ? "rotate" : ""}`} />
      </button>

      {isOpen && (
        <>
          <div className="dropdown-overlay" onClick={() => setIsOpen(false)} />
          <div className="persona-dropdown-menu glass-card">
            <div className="persona-menu-header">
              <div className="persona-menu-tabs">
                <button
                  className={`menu-tab-btn ${activeTab === "goals" ? "active" : ""}`}
                  onClick={() => setActiveTab("goals")}
                >
                  <Target size={14} /> Goals & Mode
                </button>
                <button
                  className={`menu-tab-btn ${activeTab === "splits" ? "active" : ""}`}
                  onClick={() => setActiveTab("splits")}
                >
                  <Layers size={14} /> Level & Split
                </button>
                <button
                  className={`menu-tab-btn ${activeTab === "presets" ? "active" : ""}`}
                  onClick={() => setActiveTab("presets")}
                >
                  <Users size={14} /> Quick Users
                </button>
              </div>
            </div>

            <div className="persona-menu-body">
              {activeTab === "goals" && (
                <div className="persona-grid">
                  <p className="menu-sub-desc">
                    Select your focus. Targets, macros and schedules will recalculate automatically:
                  </p>
                  <div className="persona-options-list">
                    {FITNESS_GOALS.map((goal) => {
                      const isSelected =
                        profile?.goal?.toLowerCase() === goal.name.toLowerCase() ||
                        profile?.goal === goal.id;
                      return (
                        <div
                          key={goal.id}
                          className={`persona-option-card ${isSelected ? "selected" : ""}`}
                          onClick={() => {
                            handleSelectGoal(goal);
                            setIsOpen(false);
                          }}
                        >
                          <div className="option-head">
                            <div
                              className="option-color-dot"
                              style={{ backgroundColor: goal.color }}
                            />
                            <strong>{goal.name}</strong>
                            {isSelected && <Check size={16} className="selected-check" />}
                          </div>
                          <p>{goal.tagline}</p>
                          <div className="option-chips">
                            <span>{goal.baseCalories} kcal</span>
                            <span>{goal.protein}g protein</span>
                            <span>{goal.steps} steps</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "splits" && (
                <div className="split-settings-grid">
                  <div className="selector-group">
                    <label className="group-label">
                      <Sparkles size={14} /> Experience Level
                    </label>
                    <div className="chips-row">
                      {FITNESS_LEVELS.map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          className={`chip-select ${profile?.fitnessLevel === lvl.id ? "active" : ""}`}
                          onClick={() => handleSelectLevel(lvl.id)}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="selector-group">
                    <label className="group-label">
                      <Dumbbell size={14} /> Workout Split Routine
                    </label>
                    <div className="chips-row column">
                      {WORKOUT_SPLITS.map((split) => (
                        <button
                          key={split.id}
                          type="button"
                          className={`chip-select full-width ${profile?.workoutSplit === split.id ? "active" : ""}`}
                          onClick={() => {
                            handleSelectSplit(split.id);
                            setIsOpen(false);
                          }}
                        >
                          <span>{split.label}</span>
                          {profile?.workoutSplit === split.id && <Check size={16} />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "presets" && (
                <div className="presets-list">
                  <p className="menu-sub-desc">
                    Switch between pre-configured client personas:
                  </p>
                  {PRESET_USERS.map((preset) => (
                    <div
                      key={preset.id}
                      className="preset-user-card"
                      onClick={() => handleSelectPreset(preset)}
                    >
                      <div className="preset-avatar">
                        <UserCheck size={18} />
                      </div>
                      <div className="preset-info">
                        <strong>{preset.name}</strong>
                        <span>{preset.goal} • {preset.fitnessLevel}</span>
                        <small>{preset.workoutSplit}</small>
                      </div>
                      <button className="secondary-action small">Load</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
