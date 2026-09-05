import React from "react";
import {
  Activity,
  Apple,
  ArrowRight,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Coins,
  Crown,
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  Plus,
  Scale,
  Sparkles,
  Target,
  Timer,
  TrendingDown,
  Trophy,
  Tv,
  Utensils,
  Zap,
} from "lucide-react";
import { weeklyScheduleBySplit } from "../../constants/fitnessData";
import { MEAL_CORNER_RECIPES } from "../../constants/mealsData";
import {
  calculateScore,
  getEffectiveTargets,
  getStreak,
  getTodayFocus,
} from "../../utils/calculations";
import { formatShortDate, numberValue } from "../../utils/formatters";
import ActivityRing from "../common/ActivityRing";
import FitnessReelsFeed from "../common/FitnessReelsFeed";
import LiveSessionTimer from "../common/LiveSessionTimer";
import StatCard from "../common/StatCard";
import PromoCarousel from "../carousel/PromoCarousel";
import GymScene3D from "../scene/GymScene3D";
import AdBillboard from "../common/AdBillboard";
import XpHud from "../common/XpHud";

export default function DashboardView({
  records,
  todayEntry,
  setTodayEntry,
  setTab,
  profile,
  onUpdateProfile,
  xp = 420,
}) {
  const targets = getEffectiveTargets(profile);
  const latest = records[0] || todayEntry;
  const score = calculateScore(latest, targets);
  const previous = records[1];
  const waistChange =
    previous && latest.waist
      ? (numberValue(latest.waist) - numberValue(previous.waist)).toFixed(1)
      : "0.0";
  const weightChange =
    previous && latest.weight
      ? (numberValue(latest.weight) - numberValue(previous.weight)).toFixed(1)
      : "0.0";
  const streak = getStreak(records);

  const [todayDay, todayFocusTitle, todayTag, todayDesc] = getTodayFocus(
    profile.workoutSplit,
    weeklyScheduleBySplit
  );

  const budgetHighlight =
    MEAL_CORNER_RECIPES.find((m) => m.id === "meal-soya-curry") ||
    MEAL_CORNER_RECIPES[0];
  const juiceHighlight =
    MEAL_CORNER_RECIPES.find((m) => m.id === "juice-beet-pump") ||
    MEAL_CORNER_RECIPES[1];
  const smoothieHighlight =
    MEAL_CORNER_RECIPES.find((m) => m.id === "smoothie-berry-whey") ||
    MEAL_CORNER_RECIPES[2];
  const greenHighlight =
    MEAL_CORNER_RECIPES.find((m) => m.id === "juice-green-detox") ||
    MEAL_CORNER_RECIPES[0];

  return (
    <div className="dashboard-view-content">
      <section className="dash-3d-strip glass-card-3d">
        <div className="dash-3d-copy">
          <span className="eyebrow">Live gym model</span>
          <h2>
            The floor is live, {profile?.name?.split(" ")[0] || "Athlete"}
          </h2>
          <p>
            Orbit the neon rack, book tonight’s class, and climb the PR wall —
            built for people who actually live in the gym.
          </p>
          <div className="dash-3d-actions">
            <button className="primary-action" onClick={() => setTab("arena")}>
              <Dumbbell size={16} /> Enter 3D Arena
            </button>
            <XpHud xp={xp} />
          </div>
        </div>
        <GymScene3D mode="compact" />
      </section>

      {/* 1. Advertising / Promo Video & Image Carousel */}
      <PromoCarousel />

      {/* 2. Hero Action & Focus Banner */}
      <section className="dashboard-hero-banner glass-card">
        <div className="hero-banner-left">
          <div className="hero-badge-row">
            <span className="hero-split-pill">
              <Dumbbell size={13} /> {profile.workoutSplit || "PPL Split"}
            </span>
            <span className="hero-day-pill">
              <Calendar size={13} /> Today, {todayDay}
            </span>
            {profile?.hasBlueTick && (
              <span className="verified-status-chip">
                <BadgeCheck size={13} color="var(--volt)" /> Verified Pro
              </span>
            )}
          </div>

          <h2 className="hero-banner-title">
            Focus: <span className="text-highlight">{todayFocusTitle}</span>
          </h2>
          <p className="hero-banner-desc">{todayDesc}</p>

          <div className="hero-banner-actions">
            <button className="primary-action hero-log-btn" onClick={() => setTab("tracking")}>
              <Plus size={18} />
              <span>Log Today's Progress</span>
            </button>
            <button className="secondary-action hero-view-btn" onClick={() => setTab("plan")}>
              <span>View Full Routine</span>
              <ChevronRight size={16} />
            </button>
            <button className="secondary-action hero-view-btn" onClick={() => setTab("meals")}>
              <Utensils size={16} />
              <span>Meals & Juice Bar</span>
            </button>
          </div>
        </div>

        <div className="hero-banner-right">
          <div className="streak-card-glow">
            <Flame size={36} color="var(--track-red)" className="flame-animate" />
            <div className="streak-info">
              <strong>{streak} Days</strong>
              <span>Consistency Streak</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4-Card Dynamic Metrics Grid */}
      <section className="stats-grid-section">
        <StatCard
          icon={Footprints}
          label="Steps Walked"
          value={Number(latest.steps || 0).toLocaleString()}
          hint={`Target: ${targets.steps.toLocaleString()}`}
          tone="blue"
          progress={(numberValue(latest.steps) / targets.steps) * 100}
          trend="+12% vs avg"
        />

        <StatCard
          icon={HeartPulse}
          label="Heart Rate"
          value={`${latest.heartRate || "--"} bpm`}
          hint="Resting Cardio Entry"
          tone="red"
          progress={numberValue(latest.heartRate) ? 80 : 0}
        />

        <StatCard
          icon={Flame}
          label="Calories Eaten"
          value={`${latest.caloriesEaten || 0} kcal`}
          hint={`Budget: ${targets.calories} kcal`}
          tone="orange"
          progress={(numberValue(latest.caloriesEaten) / targets.calories) * 100}
          trend={targets.goalName?.split(" ")[1]}
        />

        <StatCard
          icon={Timer}
          label="Workout Time"
          value={`${latest.workoutMinutes || 0} min`}
          hint={`Daily Goal: ${targets.workoutMinutes} min`}
          tone="green"
          progress={(numberValue(latest.workoutMinutes) / targets.workoutMinutes) * 100}
        />
      </section>

      <AdBillboard compact onCta={(ad) => setTab(ad.id === "ad-pass" ? "subscribe" : "arena")} />

      {/* 4. Motivational Athlete Reels Section */}
      <FitnessReelsFeed compact />

      {/* 5. Eatfit & Fresh Juice Bar Highlights Grid */}
      <section className="dashboard-meal-highlights glass-card">
        <div className="card-heading-row">
          <div>
            <span className="eyebrow">Eatfit & Juice Bar</span>
            <h3>Featured High-Protein Meals & Cold-Pressed Juices</h3>
          </div>
          <button className="secondary-action small" onClick={() => setTab("meals")}>
            <span>Explore Juice Bar & Recipes</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="dashboard-meals-grid">
          {/* Meal Card 1 */}
          <div className="dash-meal-card" onClick={() => setTab("meals")}>
            <img
              src={budgetHighlight.image}
              alt={budgetHighlight.title}
              className="dash-meal-img"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
              }}
            />
            <div className="dash-meal-info">
              <span className="dash-meal-badge">{budgetHighlight.badge} • {budgetHighlight.priceINR}</span>
              <strong>{budgetHighlight.title}</strong>
              <div className="dash-meal-macros">
                <span>🍗 {budgetHighlight.protein}g Protein</span>
                <span>⚡ {budgetHighlight.calories} kcal</span>
                <span>⏱️ {budgetHighlight.prepTime}</span>
              </div>
            </div>
          </div>

          {/* Juice Card 2 */}
          <div className="dash-meal-card" onClick={() => setTab("meals")}>
            <img
              src={juiceHighlight.image}
              alt={juiceHighlight.title}
              className="dash-meal-img"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=600&q=80";
              }}
            />
            <div className="dash-meal-info">
              <span className="dash-meal-badge fast" style={{ color: "var(--track-red)" }}>
                {juiceHighlight.badge} • {juiceHighlight.priceINR}
              </span>
              <strong>{juiceHighlight.title}</strong>
              <div className="dash-meal-macros">
                <span>⚡ {juiceHighlight.calories} kcal</span>
                <span>🌱 {juiceHighlight.carbs}g Nitrates</span>
                <span>⏱️ {juiceHighlight.prepTime}</span>
              </div>
            </div>
          </div>

          {/* Smoothie Card 3 */}
          <div className="dash-meal-card" onClick={() => setTab("meals")}>
            <img
              src={smoothieHighlight.image}
              alt={smoothieHighlight.title}
              className="dash-meal-img"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80";
              }}
            />
            <div className="dash-meal-info">
              <span className="dash-meal-badge" style={{ color: "var(--volt)" }}>
                {smoothieHighlight.badge} • {smoothieHighlight.priceINR}
              </span>
              <strong>{smoothieHighlight.title}</strong>
              <div className="dash-meal-macros">
                <span>🥤 {smoothieHighlight.protein}g Whey</span>
                <span>⚡ {smoothieHighlight.calories} kcal</span>
                <span>⏱️ {smoothieHighlight.prepTime}</span>
              </div>
            </div>
          </div>

          {/* Detox Card 4 */}
          <div className="dash-meal-card" onClick={() => setTab("meals")}>
            <img
              src={greenHighlight.image}
              alt={greenHighlight.title}
              className="dash-meal-img"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=600&q=80";
              }}
            />
            <div className="dash-meal-info">
              <span className="dash-meal-badge" style={{ color: "var(--lime)" }}>
                {greenHighlight.badge} • {greenHighlight.priceINR}
              </span>
              <strong>{greenHighlight.title}</strong>
              <div className="dash-meal-macros">
                <span>🌿 Alkaline Cleanse</span>
                <span>⚡ {greenHighlight.calories} kcal</span>
                <span>⏱️ {greenHighlight.prepTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Multi-Column Readiness, Macros, & Live Session */}
      <section className="dashboard-columns-grid">
        {/* Left Column: Readiness & Macro Breakdown */}
        <div className="dashboard-col">
          {/* Readiness Score Card */}
          <article className="readiness-card glass-card">
            <div className="card-heading-row">
              <div>
                <span className="eyebrow">Biometric Assessment</span>
                <h3>Daily Readiness Score</h3>
              </div>
              <Activity size={20} color="var(--volt)" />
            </div>

            <div className="readiness-body">
              <ActivityRing
                value={score.total}
                label={score.total >= 80 ? "PEAK" : score.total >= 55 ? "GOOD" : "NEEDS ENTRY"}
                sublabel="Readiness"
                color={
                  score.total >= 80
                    ? "var(--lime)"
                    : score.total >= 55
                    ? "var(--volt)"
                    : "var(--track-red)"
                }
              />

              <div className="readiness-metrics-list">
                <div className="metric-score-row">
                  <span>Steps Goal ({Math.round(score.steps)}%)</span>
                  <div className="mini-prog-track">
                    <div className="mini-prog-fill" style={{ width: `${score.steps}%` }} />
                  </div>
                </div>

                <div className="metric-score-row">
                  <span>Protein Target ({Math.round(score.protein)}%)</span>
                  <div
                    className="mini-prog-track"
                    style={{ "--prog-color": "var(--track-red)" }}
                  >
                    <div className="mini-prog-fill" style={{ width: `${score.protein}%` }} />
                  </div>
                </div>

                <div className="metric-score-row">
                  <span>Hydration Target ({Math.round(score.water)}%)</span>
                  <div className="mini-prog-track" style={{ "--prog-color": "var(--sky)" }}>
                    <div className="mini-prog-fill" style={{ width: `${score.water}%` }} />
                  </div>
                </div>

                <div className="metric-score-row">
                  <span>Sleep & Recovery ({Math.round(score.sleep)}%)</span>
                  <div className="mini-prog-track" style={{ "--prog-color": "var(--amber)" }}>
                    <div className="mini-prog-fill" style={{ width: `${score.sleep}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Macro Nutrient Breakdown Card */}
          <article className="macros-overview-card glass-card">
            <div className="card-heading-row">
              <div>
                <span className="eyebrow">{profile.dietPreference} Blueprint</span>
                <h3>Target Macro Split</h3>
              </div>
              <Apple size={20} color="var(--track-red)" />
            </div>

            <div className="macros-grid-boxes">
              <div className="macro-stat-box protein">
                <span className="macro-lbl">Protein</span>
                <strong className="macro-val">{targets.protein}g</strong>
                <small>{Math.round((targets.protein * 4 * 100) / targets.calories)}% energy</small>
              </div>

              <div className="macro-stat-box carbs">
                <span className="macro-lbl">Carbs</span>
                <strong className="macro-val">{targets.carbs}g</strong>
                <small>{Math.round((targets.carbs * 4 * 100) / targets.calories)}% energy</small>
              </div>

              <div className="macro-stat-box fats">
                <span className="macro-lbl">Healthy Fats</span>
                <strong className="macro-val">{targets.fats}g</strong>
                <small>{Math.round((targets.fats * 9 * 100) / targets.calories)}% energy</small>
              </div>

              <div className="macro-stat-box water">
                <span className="macro-lbl">Hydration</span>
                <strong className="macro-val">{targets.water}L</strong>
                <small>Daily minimum</small>
              </div>
            </div>
          </article>
        </div>

        {/* Right Column: Live Session & Body Progress */}
        <div className="dashboard-col">
          {/* Live Stopwatch Session Widget */}
          <LiveSessionTimer entry={todayEntry} setEntry={setTodayEntry} />

          {/* Cult Pass & Membership Banner */}
          <article className="membership-promo-banner glass-card" onClick={() => setTab("subscribe")}>
            <div className="member-promo-head">
              <span className="member-tier-pill">
                <Crown size={14} /> Cult Pass: {profile?.subscriptionTier?.toUpperCase() || "PRO"}
              </span>
              <span className="member-arrow"><ArrowRight size={16} /></span>
            </div>
            <h4>Unlock 1-on-1 Dedicated Mentor & Mental Health Reports</h4>
            <p>Plans start from just $3/mo (₹249). Get assigned an Olympic strength coach & daily WhatsApp audits.</p>
          </article>

          {/* Body Recomposition & Measurements */}
          <article className="body-trend-card glass-card">
            <div className="card-heading-row">
              <div>
                <span className="eyebrow">Transformation Metrics</span>
                <h3>Body Recomposition</h3>
              </div>
              <Scale size={20} color="var(--volt)" />
            </div>

            <div className="body-metrics-grid">
              <div className="body-metric-cell">
                <span className="body-metric-label">Weight</span>
                <strong className="body-metric-val">{latest.weight || "--"} kg</strong>
                <small className={Number(weightChange) <= 0 ? "trend-good" : "trend-warn"}>
                  {Number(weightChange) > 0 ? `+${weightChange}` : weightChange} kg
                </small>
              </div>

              <div className="body-metric-cell">
                <span className="body-metric-label">Waist</span>
                <strong className="body-metric-val">{latest.waist || "--"} cm</strong>
                <small className={Number(waistChange) <= 0 ? "trend-good" : "trend-warn"}>
                  {Number(waistChange) > 0 ? `+${waistChange}` : waistChange} cm
                </small>
              </div>

              <div className="body-metric-cell">
                <span className="body-metric-label">Chest</span>
                <strong className="body-metric-val">{latest.chest || "--"} cm</strong>
                <small>Upper Frame</small>
              </div>

              <div className="body-metric-cell">
                <span className="body-metric-label">Hips</span>
                <strong className="body-metric-val">{latest.hips || "--"} cm</strong>
                <small>Glute Circumference</small>
              </div>
            </div>

            <div className="card-footer-action">
              <button className="secondary-action full small" onClick={() => setTab("history")}>
                <span>View Historical Trend Charts</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
