import React, { useState } from "react";
import {
  Apple,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coins,
  CupSoda,
  DollarSign,
  Droplets,
  Filter,
  Flame,
  GlassWater,
  Info,
  Leaf,
  Plus,
  Search,
  Sparkles,
  Utensils,
  Zap,
} from "lucide-react";
import {
  JUICE_BENEFIT_GOALS,
  MEAL_CATEGORIES,
  MEAL_CORNER_RECIPES,
} from "../../constants/mealsData";
import { numberValue } from "../../utils/formatters";

export default function MealCornerView({ todayEntry, setTodayEntry, profile }) {
  const [activeCategory, setActiveCategory] = useState("All Meals");
  const [searchQuery, setSearchQuery] = useState("");
  const [loggedMealId, setLoggedMealId] = useState(null);
  const [expandedInstructionsId, setExpandedInstructionsId] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState("pre-pump");
  const [hydrationFeedback, setHydrationFeedback] = useState("");

  const filteredMeals = MEAL_CORNER_RECIPES.filter((meal) => {
    const matchesCategory =
      activeCategory === "All Meals" || meal.category === activeCategory;
    const matchesSearch =
      meal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meal.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meal.ingredients.some((i) =>
        i.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  function logMealToDailyEntry(meal) {
    const currentCalories = numberValue(todayEntry?.caloriesEaten);
    const currentProtein = numberValue(todayEntry?.protein);

    setTodayEntry((prev) => ({
      ...prev,
      caloriesEaten: String(currentCalories + meal.calories),
      protein: String(currentProtein + meal.protein),
    }));

    setLoggedMealId(meal.id);
    setTimeout(() => setLoggedMealId(null), 2500);
  }

  function addQuickHydration(amountLiters, label) {
    const currentWater = numberValue(todayEntry?.water);
    const nextWater = (currentWater + amountLiters).toFixed(1);

    setTodayEntry((prev) => ({
      ...prev,
      water: String(nextWater),
    }));

    setHydrationFeedback(`+${amountLiters}L (${label}) Logged to Today!`);
    setTimeout(() => setHydrationFeedback(""), 2500);
  }

  const activeGoalData =
    JUICE_BENEFIT_GOALS.find((g) => g.id === selectedGoal) ||
    JUICE_BENEFIT_GOALS[0];

  const highlightedRecipe = MEAL_CORNER_RECIPES.find(
    (m) => m.id === activeGoalData.recipeId
  );

  return (
    <div className="meal-corner-view-content">
      {/* Header Banner */}
      <section className="meal-corner-hero glass-card">
        <div className="meal-hero-copy">
          <div className="client-pill">
            <Utensils size={14} /> Nutrition & Cold-Pressed Fuel Hub
          </div>
          <h2 className="meal-corner-title">
            GOURMET MEALS & <span className="text-highlight">COLD-PRESSED JUICE BAR</span>
          </h2>
          <p className="meal-corner-desc">
            Engineered for high-performing athletes: Micro-filtered cold-pressed juices, nitric oxide pump elixirs, and 40g+ protein meals starting from ₹35 ($0.55).
          </p>
        </div>

        <div className="meal-search-box">
          <Search size={18} color="var(--slate)" />
          <input
            type="text"
            placeholder="Search juices, beet pump, sattu, salmon, oats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      {/* Interactive Juice & Detox Goal Engine */}
      <section className="juice-goal-engine-card glass-card">
        <div className="juice-goal-header">
          <div className="juice-header-title">
            <span className="juice-icon-pill">
              <CupSoda size={18} color="var(--volt)" />
            </span>
            <div>
              <h3>AI JUICE & DETOX ELIXIR RECOMMENDER</h3>
              <p>Select your workout phase for tailored cold-pressed recipes & bioactive benefits</p>
            </div>
          </div>
        </div>

        {/* Goal Pills */}
        <div className="juice-goal-pills-row">
          {JUICE_BENEFIT_GOALS.map((goal) => (
            <button
              key={goal.id}
              className={`juice-goal-pill ${selectedGoal === goal.id ? "active" : ""}`}
              onClick={() => setSelectedGoal(goal.id)}
            >
              {goal.label}
            </button>
          ))}
        </div>

        {/* Highlighted Juice Feature Card */}
        {highlightedRecipe && (
          <div className="highlighted-juice-box">
            <div className="highlight-juice-visual">
              <img
                src={highlightedRecipe.image}
                alt={highlightedRecipe.title}
                className="highlight-juice-img"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=600&q=80";
                }}
              />
              <span
                className="juice-badge-tag"
                style={{ backgroundColor: highlightedRecipe.badgeColor }}
              >
                {highlightedRecipe.badge}
              </span>
            </div>

            <div className="highlight-juice-info">
              <div className="highlight-juice-top">
                <h4>{activeGoalData.title}</h4>
                <span className="juice-price-chip">
                  <Coins size={13} /> {highlightedRecipe.priceINR} ({highlightedRecipe.priceUSD})
                </span>
              </div>
              <p className="highlight-juice-desc">{activeGoalData.desc}</p>

              <div className="highlight-macros-row">
                <span>🔥 {highlightedRecipe.calories} kcal</span>
                <span>⚡ {highlightedRecipe.protein}g Protein</span>
                <span>🌱 {highlightedRecipe.carbs}g Carbs</span>
                <span>⏱️ {highlightedRecipe.prepTime} Prep</span>
              </div>

              <div className="highlight-juice-actions">
                <button
                  className="primary-action juice-log-btn"
                  onClick={() => logMealToDailyEntry(highlightedRecipe)}
                >
                  <Plus size={16} /> Add to Today's Fuel Log
                </button>
                <button
                  className="secondary-action juice-filter-btn"
                  onClick={() =>
                    setActiveCategory("🧃 Cold-Pressed Juices & Detox Elixirs")
                  }
                >
                  View All Juices & Elixirs
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 1-Tap Quick Hydration & Electrolyte Tracker */}
      <section className="quick-hydration-banner glass-card">
        <div className="hydration-left">
          <div className="hydration-indicator">
            <Droplets size={22} color="var(--sky)" />
          </div>
          <div>
            <strong>1-TAP HYDRATION & RECOVERY LOGGER</strong>
            <span>Today's Total: <strong>{todayEntry?.water || "0"} Liters</strong> logged</span>
          </div>
        </div>

        <div className="hydration-quick-pills">
          <button
            className="hydro-pill"
            onClick={() => addQuickHydration(0.25, "Glass of Water")}
          >
            +250ml Water
          </button>
          <button
            className="hydro-pill juice-tone"
            onClick={() => addQuickHydration(0.35, "Cold-Pressed Juice")}
          >
            +350ml Juice
          </button>
          <button
            className="hydro-pill shake-tone"
            onClick={() => addQuickHydration(0.5, "Electrolyte / Shake")}
          >
            +500ml Bottle
          </button>
        </div>

        {hydrationFeedback && (
          <div className="hydration-feedback-toast">
            <CheckCircle2 size={15} /> {hydrationFeedback}
          </div>
        )}
      </section>

      {/* Category Filter Chips */}
      <div className="meal-category-chips-bar" role="tablist">
        {MEAL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`meal-cat-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recipe Cards Grid */}
      <div className="meal-recipes-grid">
        {filteredMeals.map((meal) => {
          const isJustLogged = loggedMealId === meal.id;
          const isInstructionsOpen = expandedInstructionsId === meal.id;

          return (
            <article key={meal.id} className="meal-recipe-card glass-card">
              <div className="meal-card-media">
                <img
                  src={meal.image}
                  alt={meal.title}
                  className="meal-card-img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                <div
                  className="meal-badge-pill"
                  style={{ backgroundColor: meal.badgeColor }}
                >
                  <Sparkles size={11} /> {meal.badge}
                </div>
                <div className="meal-diet-tag">{meal.diet}</div>
              </div>

              <div className="meal-card-content">
                <div className="meal-cost-time-row">
                  <span className="meal-price-badge">
                    <Coins size={14} /> {meal.priceINR} ({meal.priceUSD})
                  </span>
                  <span className="meal-time-badge">
                    <Clock size={13} /> {meal.prepTime}
                  </span>
                </div>

                <h3 className="meal-item-title">{meal.title}</h3>
                <p className="meal-item-desc">{meal.desc}</p>

                {/* Macros Strip */}
                <div className="meal-macros-strip">
                  <div className="meal-macro-box protein">
                    <strong>{meal.protein}g</strong>
                    <span>Protein</span>
                  </div>
                  <div className="meal-macro-box carbs">
                    <strong>{meal.carbs}g</strong>
                    <span>Carbs</span>
                  </div>
                  <div className="meal-macro-box fats">
                    <strong>{meal.fats}g</strong>
                    <span>Fats</span>
                  </div>
                  <div className="meal-macro-box cals">
                    <strong>{meal.calories}</strong>
                    <span>kcal</span>
                  </div>
                </div>

                {/* Ingredients List */}
                <div className="meal-ingredients-box">
                  <strong>Key Ingredients:</strong>
                  <ul>
                    {meal.ingredients.map((ing, idx) => (
                      <li key={idx}>• {ing}</li>
                    ))}
                  </ul>
                </div>

                {/* Expandable Preparation Instructions */}
                {meal.instructions && (
                  <div className="meal-instructions-accordion">
                    <button
                      type="button"
                      className="instructions-toggle-btn"
                      onClick={() =>
                        setExpandedInstructionsId(
                          isInstructionsOpen ? null : meal.id
                        )
                      }
                    >
                      <span>Chef & Barista Instructions</span>
                      <ChevronDown
                        size={15}
                        className={`chevron-icon ${
                          isInstructionsOpen ? "rotate" : ""
                        }`}
                      />
                    </button>
                    {isInstructionsOpen && (
                      <div className="instructions-body">
                        <p>{meal.instructions}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* 1-Tap Log Button */}
                <button
                  className={`primary-action full log-meal-btn ${
                    isJustLogged ? "logged-success" : ""
                  }`}
                  onClick={() => logMealToDailyEntry(meal)}
                >
                  {isJustLogged ? (
                    <>
                      <CheckCircle2 size={18} /> Logged +{meal.calories} kcal (+{meal.protein}g Protein)!
                    </>
                  ) : (
                    <>
                      <Plus size={18} /> Add to Today's Food Log
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

