import React, { useState } from "react";
import {
  Apple,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Dumbbell,
  Filter,
  Flame,
  Info,
  Layers,
  Play,
  Plus,
  Sparkles,
  Target,
  Timer,
  Utensils,
  X,
  Zap,
} from "lucide-react";
import {
  EXERCISE_LIBRARY,
  NUTRITION_PLANS,
  weeklyScheduleBySplit,
  WORKOUT_CATEGORIES_METADATA,
  WORKOUT_SPLITS,
} from "../../constants/fitnessData";
import { getEffectiveTargets } from "../../utils/calculations";

export default function PlanView({ profile, onUpdateProfile }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [dietMode, setDietMode] = useState(profile?.dietPreference || "Non-Veg");
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [completedSets, setCompletedSets] = useState({});

  const targets = getEffectiveTargets(profile);
  const currentSplit = profile?.workoutSplit || "Push Pull Legs (PPL)";
  const schedule =
    weeklyScheduleBySplit[currentSplit] ||
    weeklyScheduleBySplit["Push Pull Legs (PPL)"];

  const filteredExercises =
    activeCategory === "All"
      ? EXERCISE_LIBRARY
      : EXERCISE_LIBRARY.filter((ex) => ex.category === activeCategory);

  const activeCategoryMeta =
    WORKOUT_CATEGORIES_METADATA.find((c) => c.id === activeCategory) ||
    WORKOUT_CATEGORIES_METADATA[0];

  const meals = NUTRITION_PLANS[dietMode] || NUTRITION_PLANS["Non-Veg"];

  function handleSelectExercise(exercise) {
    setSelectedExercise(exercise);
  }

  function handleNextExercise() {
    if (!selectedExercise) return;
    const currentIndex = filteredExercises.findIndex(
      (e) => e.id === selectedExercise.id || e.name === selectedExercise.name
    );
    const nextIndex = (currentIndex + 1) % filteredExercises.length;
    setSelectedExercise(filteredExercises[nextIndex]);
  }

  function handlePrevExercise() {
    if (!selectedExercise) return;
    const currentIndex = filteredExercises.findIndex(
      (e) => e.id === selectedExercise.id || e.name === selectedExercise.name
    );
    const prevIndex =
      (currentIndex - 1 + filteredExercises.length) % filteredExercises.length;
    setSelectedExercise(filteredExercises[prevIndex]);
  }

  function toggleSet(exerciseId, setNumber) {
    const key = `${exerciseId}-set-${setNumber}`;
    setCompletedSets((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  return (
    <div className="plan-view-content">
      {/* Top Split & Targets Summary Banner */}
      <section className="plan-header-banner glass-card">
        <div className="plan-header-top">
          <div>
            <div className="client-pill">
              <Sparkles size={14} /> Tailored Protocol
            </div>
            <h2 className="plan-title">{currentSplit}</h2>
            <p className="plan-desc">
              Synchronized for <strong>{profile?.goal || "Fitness"}</strong> with{" "}
              {profile?.fitnessLevel || "Intermediate"} volume loading.
            </p>
          </div>

          <div className="split-quick-change">
            <label htmlFor="split-select-quick">Change Split Routine:</label>
            <select
              id="split-select-quick"
              className="modern-select small-select"
              value={currentSplit}
              onChange={(e) =>
                onUpdateProfile({
                  ...profile,
                  workoutSplit: e.target.value,
                })
              }
            >
              {WORKOUT_SPLITS.map((split) => (
                <option key={split.id} value={split.id}>
                  {split.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="plan-targets-pill-row">
          <div className="plan-pill">
            <span>Daily Calories</span>
            <strong>{targets.calories} kcal</strong>
          </div>
          <div className="plan-pill">
            <span>Protein Target</span>
            <strong>{targets.protein}g</strong>
          </div>
          <div className="plan-pill">
            <span>Session Length</span>
            <strong>{targets.workoutMinutes} mins</strong>
          </div>
          <div className="plan-pill">
            <span>Hydration</span>
            <strong>{targets.water} L/day</strong>
          </div>
        </div>
      </section>

      {/* 1. Weekly Workout Schedule */}
      <section className="plan-section">
        <div className="section-head-bar">
          <div className="section-title-wrap">
            <CalendarDays size={20} color="var(--track-red)" />
            <h3>7-Day Periodized Schedule</h3>
          </div>
          <span className="section-tag-badge">Weekly Cycle</span>
        </div>

        <div className="weekly-schedule-grid">
          {schedule.map(([day, title, tag, desc], idx) => {
            const isToday =
              new Date().getDay() === (idx === 6 ? 0 : idx + 1);
            return (
              <article
                key={day}
                className={`schedule-day-card glass-card ${
                  isToday ? "today-highlight" : ""
                }`}
              >
                <div className="day-card-head">
                  <span className="day-name">{day}</span>
                  <span className={`day-tag-badge tag-${tag.toLowerCase()}`}>
                    {tag}
                  </span>
                </div>
                <strong className="day-focus-title">{title}</strong>
                <p className="day-focus-desc">{desc}</p>
                {isToday && (
                  <div className="today-badge-chip">
                    <Check size={12} /> Today's Routine
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Category-Wise Interactive Exercise Hub */}
      <section className="plan-section workout-library-hub">
        <div className="section-head-bar">
          <div className="section-title-wrap">
            <Dumbbell size={20} color="var(--volt)" />
            <div>
              <h3>Category-Wise Exercise & Technique Library</h3>
              <p className="section-sub-desc">
                Select a target muscle group to inspect movement mechanics, form cues, and log sets
              </p>
            </div>
          </div>
          <span className="section-count-badge">
            {filteredExercises.length} Movements ({activeCategory})
          </span>
        </div>

        {/* Visual Muscle Category Hub Cards */}
        <div className="workout-categories-grid">
          {WORKOUT_CATEGORIES_METADATA.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                className={`workout-category-tile glass-card ${
                  isActive ? "active" : ""
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <div className="cat-tile-top">
                  <span className="cat-tile-icon">{cat.icon}</span>
                  <span className="cat-tile-count">{cat.count} Ex</span>
                </div>
                <strong className="cat-tile-name">{cat.name}</strong>
                <span className="cat-tile-tag">{cat.tag}</span>
              </button>
            );
          })}
        </div>

        {/* Sleek, Modern Movement Cards Grid */}
        <div className="sleek-exercises-grid">
          {filteredExercises.map((exercise) => {
            const isSelected =
              selectedExercise &&
              (selectedExercise.id === exercise.id ||
                selectedExercise.name === exercise.name);

            return (
              <article
                key={exercise.name}
                className={`sleek-exercise-card glass-card ${
                  isSelected ? "selected-active" : ""
                }`}
                onClick={() => handleSelectExercise(exercise)}
              >
                <div className="sleek-card-media">
                  <img
                    src={exercise.image}
                    alt={exercise.name}
                    className="sleek-card-img"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="sleek-media-overlay" />
                  <span className={`sleek-diff-chip diff-${exercise.difficulty.toLowerCase()}`}>
                    {exercise.difficulty}
                  </span>
                  <span className="sleek-cat-chip">{exercise.category}</span>
                </div>

                <div className="sleek-card-body">
                  <div className="sleek-card-head">
                    <h4 className="sleek-exercise-title">{exercise.name}</h4>
                    <span className="sleek-reps-tag">
                      <Zap size={12} color="var(--volt)" /> {exercise.reps}
                    </span>
                  </div>

                  <p className="sleek-target-muscles">
                    <strong>Target:</strong> {exercise.focus}
                  </p>

                  <div className="sleek-card-footer">
                    <span className="sleek-tip-text">
                      <Info size={12} /> {exercise.tips}
                    </span>
                    <button
                      className="sleek-inspect-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectExercise(exercise);
                      }}
                    >
                      <span>Inspect</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive Exercise Detail & Set Logger Modal */}
      {selectedExercise && (
        <div
          className="exercise-modal-overlay"
          onClick={() => setSelectedExercise(null)}
        >
          <div
            className="exercise-modal-panel glass-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="modal-header-bar">
              <div className="modal-title-wrap">
                <span className="modal-cat-tag">
                  {selectedExercise.category} • {selectedExercise.difficulty}
                </span>
                <h3>{selectedExercise.name}</h3>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedExercise(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-content-grid">
              {/* Media & Anatomy Column */}
              <div className="modal-media-col">
                <div className="modal-image-wrapper">
                  <img
                    src={selectedExercise.image}
                    alt={selectedExercise.name}
                    className="modal-exercise-img"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="modal-image-badge">
                    <Zap size={14} color="var(--volt)" /> Recommended Target:{" "}
                    <strong>{selectedExercise.reps}</strong>
                  </div>
                </div>

                <div className="modal-target-box">
                  <strong>🎯 Biomechanical Focus</strong>
                  <p>{selectedExercise.focus}</p>
                </div>
              </div>

              {/* Form Cues & Set Logger Column */}
              <div className="modal-info-col">
                <div className="modal-form-guide">
                  <h4>
                    <Info size={16} color="var(--volt)" /> Elite Coaching Form Cues
                  </h4>
                  <p className="modal-cue-paragraph">{selectedExercise.tips}</p>
                </div>

                {/* Interactive 4-Set Logger */}
                <div className="modal-sets-tracker">
                  <div className="sets-tracker-header">
                    <h4>
                      <Dumbbell size={16} color="var(--lime)" /> Today's Working Sets
                    </h4>
                    <span>Tap checkmark as you complete each set</span>
                  </div>

                  <div className="sets-rows-container">
                    {[1, 2, 3, 4].map((setNum) => {
                      const isDone =
                        completedSets[
                          `${
                            selectedExercise.id || selectedExercise.name
                          }-set-${setNum}`
                        ];

                      return (
                        <div
                          key={setNum}
                          className={`set-log-row ${
                            isDone ? "set-completed" : ""
                          }`}
                        >
                          <span className="set-index-chip">Set {setNum}</span>
                          <span className="set-target-hint">
                            {selectedExercise.reps.split(" ")[2] || "8-12 reps"}
                          </span>
                          <button
                            className={`set-check-btn ${isDone ? "checked" : ""}`}
                            onClick={() =>
                              toggleSet(
                                selectedExercise.id || selectedExercise.name,
                                setNum
                              )
                            }
                          >
                            {isDone ? <Check size={16} /> : <span>Log Set</span>}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Modal Navigation Footer */}
                <div className="modal-nav-footer">
                  <button
                    className="secondary-action small modal-nav-btn"
                    onClick={handlePrevExercise}
                  >
                    <ArrowLeft size={15} />
                    <span>Previous Movement</span>
                  </button>

                  <button
                    className="primary-action small modal-nav-btn"
                    onClick={handleNextExercise}
                  >
                    <span>Next Movement</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Precision Nutrition & Meal Blueprint */}
      <section className="plan-section">
        <div className="section-head-bar">
          <div className="section-title-wrap">
            <Utensils size={20} color="var(--sage)" />
            <h3>Precision Nutrition & Meal Timeline</h3>
          </div>

          {/* Diet Toggle */}
          <div className="diet-toggle-switch">
            <button
              className={`diet-btn ${dietMode === "Non-Veg" ? "active" : ""}`}
              onClick={() => setDietMode("Non-Veg")}
            >
              🍗 Non-Veg Plan
            </button>
            <button
              className={`diet-btn ${dietMode === "Veg" ? "active" : ""}`}
              onClick={() => setDietMode("Veg")}
            >
              🥗 Veg & Plant Plan
            </button>
          </div>
        </div>

        <div className="meals-timeline-grid">
          {meals.map((meal, index) => (
            <article key={index} className="meal-timeline-card glass-card">
              <div className="meal-time-badge">
                <span>{meal.time}</span>
              </div>

              <div className="meal-body">
                <div className="meal-head-row">
                  <h4 className="meal-name">{meal.meal}</h4>
                  <span className="meal-cal-pill">{meal.calories}</span>
                </div>
                <p className="meal-ingredients">{meal.items}</p>

                <div className="meal-macros-row">
                  <span className="macro-chip protein">P: {meal.protein}</span>
                  <span className="macro-chip carbs">C: {meal.carbs}</span>
                  <span className="macro-chip fats">F: {meal.fats}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
