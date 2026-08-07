import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  Apple,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronRight,
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  History,
  Home,
  KeyRound,
  LogOut,
  Mail,
  Moon,
  Phone,
  Play,
  Plus,
  Ruler,
  Save,
  Settings,
  Target,
  Timer,
  TrendingDown,
  Trophy,
  User,
  Utensils,
  Weight,
} from "lucide-react";
import "./styles.css";
import { isSupabaseConfigured, supabase } from "./supabaseClient";

const BRAND_NAME = "Fitwith X";
const STORAGE_KEY = "satyam-fitness-live-records";
const PREF_KEY = "satyam-fitness-preferences";
const PROFILE_KEY = "satyam-fitness-profile";

const emptyProfile = {
  name: "",
  age: "",
  goal: "",
  email: "",
  phone: "",
};

const targets = {
  calories: 2000,
  protein: 145,
  steps: 8000,
  water: 3,
  sleep: 7.5,
  workoutMinutes: 35,
  heartRate: 72,
};

const weeklySchedule = [
  ["Monday", "Upper Body Push", "Strength"],
  ["Tuesday", "Lower Body + Glutes", "Strength"],
  ["Wednesday", "Active Recovery Walk", "Recovery"],
  ["Thursday", "Core & Full Body", "Strength"],
  ["Friday", "Upper Body Pull & Back", "Strength"],
  ["Saturday", "HIIT / Cardio Circuit", "Cardio"],
  ["Sunday", "Rest + Stretching", "Rest"],
];

const meals = [
  ["7:30 AM", "Breakfast", "Eggs or paneer, roti, green tea", "28g", "380"],
  ["10:30 AM", "Snack", "Greek yogurt or curd with fruit", "15g", "220"],
  ["1:00 PM", "Lunch", "Dal, rice or roti, sabzi, salad", "22g", "480"],
  ["4:00 PM", "Pre-workout", "Peanut butter toast, milk or sattu", "18g", "320"],
  ["7:00 PM", "Dinner", "Paneer or eggs, chana or rajma, vegetables", "35g", "540"],
  ["9:30 PM", "Before bed", "Warm milk and almonds", "9g", "160"],
];

const exercises = [
  ["Push-Up", "3 x 8-12", "Chest, shoulders, triceps"],
  ["Bodyweight Squat", "3 x 12-15", "Quads, glutes, hamstrings"],
  ["Plank", "3 x 30-60 sec", "Core and posture"],
  ["Glute Bridge", "3 x 15-20", "Glutes and lower back"],
  ["Inverted Row", "3 x 8-12", "Back and biceps"],
  ["Mountain Climbers", "3 x 20", "Core and cardio"],
  ["Reverse Lunge", "3 x 10 each", "Legs and balance"],
  ["Superman Hold", "3 x 12-15", "Posterior chain"],
];

const emptyEntry = {
  date: new Date().toISOString().slice(0, 10),
  weight: "",
  waist: "",
  chest: "",
  hips: "",
  steps: "",
  heartRate: "",
  caloriesBurned: "",
  caloriesEaten: "",
  protein: "",
  water: "",
  sleep: "",
  workoutMinutes: "",
  mood: "Good",
  notes: "",
};

function loadJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function numberValue(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function clamp(value, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(new Date(`${dateString}T00:00:00`));
}

function getTodayFocus() {
  const day = new Date().getDay();
  const index = day === 0 ? 6 : day - 1;
  return weeklySchedule[index];
}

function calculateScore(entry) {
  const steps = clamp((numberValue(entry.steps) / targets.steps) * 100);
  const protein = clamp((numberValue(entry.protein) / targets.protein) * 100);
  const water = clamp((numberValue(entry.water) / targets.water) * 100);
  const sleep = clamp((numberValue(entry.sleep) / targets.sleep) * 100);
  const workout = clamp((numberValue(entry.workoutMinutes) / targets.workoutMinutes) * 100);
  const caloriesIn = numberValue(entry.caloriesEaten);
  const caloriesScore = caloriesIn ? clamp(100 - Math.abs(caloriesIn - targets.calories) / 8) : 0;
  const total = Math.round(
    steps * 0.2 + protein * 0.22 + water * 0.13 + sleep * 0.15 + workout * 0.15 + caloriesScore * 0.15
  );
  return { total, steps, protein, water, sleep, workout, caloriesScore };
}

function getStreak(records) {
  const days = new Set(records.map((record) => record.date));
  let streak = 0;
  const cursor = new Date();
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function WelcomeScreen({ onContinue }) {
  return (
    <main className="welcome-screen">
      <div className="phone-shell welcome-shell">
        <div className="welcome-glow" />
        <div className="client-pill">
          <User size={15} />
          Personal fitness tracker
        </div>
        <section className="welcome-copy">
          <p className="eyebrow">Welcome to your transformation tracker</p>
          <h1>Let us set up your profile.</h1>
          <p>
            Answer a few quick questions first. Then your home page, tracking, and progress records will feel personal from the start.
          </p>
        </section>
        <button className="primary-action" onClick={onContinue}>
          Continue
          <ArrowRight size={20} />
        </button>
      </div>
    </main>
  );
}

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitAuth(event) {
    event.preventDefault();
    setStatus("");

    if (!isSupabaseConfigured) {
      setStatus("Supabase is not configured yet. Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY first.");
      return;
    }

    setIsSubmitting(true);
    const authRequest = mode === "login"
      ? supabase.auth.signInWithPassword({ email, password })
      : supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });

    const { data, error } = await authRequest;
    setIsSubmitting(false);

    if (error) {
      setStatus(error.message);
      return;
    }

    if (data.session) {
      onAuthenticated(data.session);
      return;
    }

    setStatus("Account created. Please check your email to confirm your sign up, then log in.");
    setMode("login");
  }

  return (
    <main className="welcome-screen">
      <form className="phone-shell auth-shell" onSubmit={submitAuth}>
        <div>
          <div className="client-pill">
            <KeyRound size={15} />
            Secure account
          </div>
          <section className="setup-copy">
            <p className="eyebrow">{BRAND_NAME} authentication</p>
            <h1>{mode === "login" ? "Log in to continue." : "Create your account."}</h1>
          </section>
        </div>

        <div className="auth-toggle" role="tablist" aria-label="Authentication mode">
          <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Login</button>
          <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")}>Sign up</button>
        </div>

        <div className="setup-fields auth-fields">
          {mode === "signup" && (
            <label className="setup-field">
              <span>Full name</span>
              <input value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Enter your full name" required />
            </label>
          )}
          <label className="setup-field">
            <span>Email id</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" required />
          </label>
          <label className="setup-field">
            <span>Password</span>
            <input type="password" minLength="6" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimum 6 characters" required />
          </label>
          {status && <p className="auth-status">{status}</p>}
        </div>

        <button className="primary-action" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
          <ArrowRight size={20} />
        </button>
      </form>
    </main>
  );
}

function ProfileSetup({ initialProfile, onSave }) {
  const [profile, setProfile] = useState(initialProfile || emptyProfile);

  const updateProfile = (key) => (event) => {
    setProfile((current) => ({ ...current, [key]: event.target.value }));
  };

  function submitProfile(event) {
    event.preventDefault();
    onSave({
      ...profile,
      name: profile.name.trim(),
      goal: profile.goal.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
    });
  }

  return (
    <main className="welcome-screen">
      <form className="phone-shell setup-shell" onSubmit={submitProfile}>
        <div>
          <div className="client-pill">
            <User size={15} />
            New user setup
          </div>
          <section className="setup-copy">
            <p className="eyebrow">Before we begin</p>
            <h1>Tell us about yourself.</h1>
          </section>
        </div>

        <div className="setup-fields">
          <label className="setup-field">
            <span>What is your name?</span>
            <input value={profile.name} onChange={updateProfile("name")} placeholder="Enter your full name" required />
          </label>
          <label className="setup-field">
            <span>What is your age?</span>
            <input type="number" min="10" max="100" value={profile.age} onChange={updateProfile("age")} placeholder="24" required />
          </label>
          <label className="setup-field">
            <span>What is your goal?</span>
            <input value={profile.goal} onChange={updateProfile("goal")} placeholder="Fat loss, muscle gain, fitness..." required />
          </label>
          <label className="setup-field">
            <span>What is your email?</span>
            <input type="email" value={profile.email} onChange={updateProfile("email")} placeholder="name@example.com" required />
          </label>
          <label className="setup-field">
            <span>What is your phone number?</span>
            <input type="tel" value={profile.phone} onChange={updateProfile("phone")} placeholder="+91 98765 43210" required />
          </label>
        </div>

        <button className="primary-action" type="submit">
          Start my dashboard
          <ArrowRight size={20} />
        </button>
      </form>
    </main>
  );
}

function StatCard({ icon: Icon, label, value, hint, tone = "orange" }) {
  return (
    <article className={`stat-card tone-${tone}`}>
      <div className="stat-icon">
        <Icon size={19} />
      </div>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
        {hint && <small>{hint}</small>}
      </div>
    </article>
  );
}

function Ring({ value, label }) {
  const score = clamp(value);
  return (
    <div className="ring" style={{ "--score": `${score}%` }}>
      <div>
        <strong>{Math.round(score)}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function Dashboard({ records, todayEntry, setTab, profile }) {
  const [day, focus, tag] = getTodayFocus();
  const latest = records[0] || todayEntry;
  const score = calculateScore(latest);
  const previous = records[1];
  const waistChange = previous && latest.waist ? (numberValue(latest.waist) - numberValue(previous.waist)).toFixed(1) : "0.0";
  const streak = getStreak(records);

  return (
    <section className="screen-body">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">Today, {day}</p>
          <h2>Welcome, {profile.name}</h2>
          <p>{focus} is your {tag.toLowerCase()} focus today. Keep the entry clean and let the numbers guide the next move.</p>
        </div>
        <button className="icon-action" onClick={() => setTab("tracking")} aria-label="Add today's progress">
          <Plus size={22} />
        </button>
        <div className="hero-graphic" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="score-row">
        <Ring value={score.total} label="Score" />
        <div className="score-copy">
          <span>Daily readiness</span>
          <strong>{score.total >= 80 ? "Excellent pace" : score.total >= 55 ? "Solid progress" : "Needs entry"}</strong>
          <p>{records.length ? `${records.length} saved daily records` : "No record saved yet"}</p>
        </div>
      </div>

      <div className="stat-grid">
        <StatCard icon={Footprints} label="Steps" value={latest.steps || "0"} hint={`Goal ${targets.steps}`} tone="blue" />
        <StatCard icon={HeartPulse} label="Heart rate" value={`${latest.heartRate || "0"} bpm`} hint="Resting entry" tone="red" />
        <StatCard icon={Flame} label="Calories eaten" value={latest.caloriesEaten || "0"} hint={`Target ${targets.calories}`} tone="orange" />
        <StatCard icon={Timer} label="Training" value={`${latest.workoutMinutes || "0"} min`} hint="Today" tone="green" />
      </div>

      <div className="two-column">
        <article className="panel">
          <div className="panel-heading">
            <h3>Body trend</h3>
            <TrendingDown size={18} />
          </div>
          <div className="metric-list">
            <div><span>Weight</span><strong>{latest.weight || "--"} kg</strong></div>
            <div><span>Waist</span><strong>{latest.waist || "--"} cm</strong></div>
            <div><span>Waist change</span><strong>{waistChange} cm</strong></div>
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <h3>Consistency</h3>
            <Trophy size={18} />
          </div>
          <div className="metric-list">
            <div><span>Current streak</span><strong>{streak} days</strong></div>
            <div><span>Protein</span><strong>{latest.protein || "0"}g</strong></div>
            <div><span>Sleep</span><strong>{latest.sleep || "0"}h</strong></div>
          </div>
        </article>
      </div>
    </section>
  );
}

function LiveSession({ entry, setEntry }) {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  React.useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const minutes = Math.floor(seconds / 60);
  const display = `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  function finishSession() {
    setRunning(false);
    setEntry((current) => ({
      ...current,
      workoutMinutes: String(Math.max(numberValue(current.workoutMinutes), Math.max(1, minutes))),
      caloriesBurned: String(Math.max(numberValue(current.caloriesBurned), Math.round(seconds * 0.12))),
    }));
  }

  return (
    <article className="live-card">
      <div>
        <p className="eyebrow">Live session</p>
        <strong>{display}</strong>
        <span>Active workout timer</span>
      </div>
      <div className="live-actions">
        <button className="round-button" onClick={() => setRunning((value) => !value)} aria-label={running ? "Pause session" : "Start session"}>
          <Play size={20} fill="currentColor" />
        </button>
        <button className="secondary-action small" onClick={finishSession}>Finish</button>
      </div>
    </article>
  );
}

function Field({ icon: Icon, label, value, onChange, suffix, type = "number", placeholder = "0" }) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <label className="field" htmlFor={id}>
      <span id={`${id}-label`}>
        <Icon size={16} />
        {label}
      </span>
      <div>
        <input id={id} type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} aria-labelledby={`${id}-label`} />
        {suffix && <em>{suffix}</em>}
      </div>
    </label>
  );
}

function Tracking({ entry, setEntry, onSave, records }) {
  const score = calculateScore(entry);
  const latest = records[0];

  const setValue = (key) => (value) => setEntry((current) => ({ ...current, [key]: value }));

  return (
    <section className="screen-body">
      <LiveSession entry={entry} setEntry={setEntry} />

      <div className="panel">
        <div className="panel-heading">
          <h3>Today's progress</h3>
          <Save size={18} />
        </div>
        <div className="form-grid">
          <Field icon={CalendarDays} label="Date" type="date" value={entry.date} onChange={setValue("date")} />
          <Field icon={Weight} label="Weight" value={entry.weight} onChange={setValue("weight")} suffix="kg" />
          <Field icon={Ruler} label="Waist" value={entry.waist} onChange={setValue("waist")} suffix="cm" />
          <Field icon={Ruler} label="Chest" value={entry.chest} onChange={setValue("chest")} suffix="cm" />
          <Field icon={Ruler} label="Hips" value={entry.hips} onChange={setValue("hips")} suffix="cm" />
          <Field icon={Footprints} label="Steps" value={entry.steps} onChange={setValue("steps")} />
          <Field icon={HeartPulse} label="Heartbeat" value={entry.heartRate} onChange={setValue("heartRate")} suffix="bpm" />
          <Field icon={Flame} label="Calories burned" value={entry.caloriesBurned} onChange={setValue("caloriesBurned")} suffix="kcal" />
          <Field icon={Utensils} label="Calories eaten" value={entry.caloriesEaten} onChange={setValue("caloriesEaten")} suffix="kcal" />
          <Field icon={Apple} label="Protein" value={entry.protein} onChange={setValue("protein")} suffix="g" />
          <Field icon={Activity} label="Water" value={entry.water} onChange={setValue("water")} suffix="L" />
          <Field icon={Moon} label="Sleep" value={entry.sleep} onChange={setValue("sleep")} suffix="h" />
        </div>

        <label className="notes-field">
          <span>Notes</span>
          <textarea value={entry.notes} onChange={(event) => setValue("notes")(event.target.value)} placeholder="Workout quality, hunger, soreness, mood..." />
        </label>

        <button className="primary-action full" onClick={onSave}>
          Save daily record
          <Check size={20} />
        </button>
      </div>

      <div className="progress-strip">
        <Ring value={score.steps} label="Steps" />
        <Ring value={score.protein} label="Protein" />
        <Ring value={score.water} label="Water" />
      </div>

      {latest && (
        <article className="panel">
          <div className="panel-heading">
            <h3>Last saved</h3>
            <span>{formatDate(latest.date)}</span>
          </div>
          <div className="compact-record">
            <span>{latest.steps || 0} steps</span>
            <span>{latest.protein || 0}g protein</span>
            <span>{latest.caloriesEaten || 0} kcal</span>
          </div>
        </article>
      )}
    </section>
  );
}

function HistoryView({ records }) {
  return (
    <section className="screen-body">
      <div className="panel">
        <div className="panel-heading">
          <h3>Daily records</h3>
          <History size={18} />
        </div>
        <div className="history-list">
          {records.length === 0 && <p className="empty-state">Saved days will appear here.</p>}
          {records.map((record) => {
            const score = calculateScore(record).total;
            return (
              <article className="history-item" key={record.date}>
                <div>
                  <strong>{formatDate(record.date)}</strong>
                  <span>{record.weight || "--"} kg | {record.waist || "--"} cm waist</span>
                </div>
                <div>
                  <em>{score}</em>
                  <ChevronRight size={18} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PlanView() {
  return (
    <section className="screen-body">
      <div className="panel">
        <div className="panel-heading">
          <h3>Weekly schedule</h3>
          <CalendarDays size={18} />
        </div>
        <div className="schedule-list">
          {weeklySchedule.map(([day, focus, tag]) => (
            <div key={day}>
              <span>{day}</span>
              <strong>{focus}</strong>
              <em>{tag}</em>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <h3>Workout library</h3>
          <Target size={18} />
        </div>
        <div className="exercise-list">
          {exercises.map(([name, reps, focus]) => (
            <article key={name}>
              <strong>{name}</strong>
              <span>{focus}</span>
              <em>{reps}</em>
            </article>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <h3>Nutrition plan</h3>
          <Utensils size={18} />
        </div>
        <div className="meal-list">
          {meals.map(([time, title, items, protein, calories]) => (
            <article key={`${time}-${title}`}>
              <time>{time}</time>
              <div>
                <strong>{title}</strong>
                <span>{items}</span>
              </div>
              <em>{protein} | {calories} kcal</em>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SettingsView({ profile, resetWelcome, clearRecords, editProfile, userEmail, onSignOut }) {
  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "U";

  return (
    <section className="screen-body">
      <div className="panel">
        <div className="panel-heading">
          <h3>Client profile</h3>
          <Settings size={18} />
        </div>
        <div className="profile-card">
          <div className="avatar">{initials}</div>
          <div className="profile-summary">
            <strong>{profile.name}</strong>
            <div className="profile-chips">
              <span>{profile.age} years</span>
              <span>{profile.goal}</span>
            </div>
          </div>
        </div>
        <div className="target-list profile-list">
          <div><span><Mail size={14} /> Login email</span><strong>{userEmail || profile.email}</strong></div>
          <div><span><Phone size={14} /> Phone</span><strong>{profile.phone}</strong></div>
        </div>
        <div className="target-list">
          <div><span>Calories</span><strong>{targets.calories} kcal</strong></div>
          <div><span>Protein</span><strong>{targets.protein}g</strong></div>
          <div><span>Steps</span><strong>{targets.steps}</strong></div>
          <div><span>Sleep</span><strong>{targets.sleep}h</strong></div>
        </div>
        <div className="settings-actions">
          <button className="secondary-action full" onClick={editProfile}>Edit profile questions</button>
          <button className="secondary-action full" onClick={resetWelcome}>Show welcome again</button>
          <button className="secondary-action full" onClick={onSignOut}><LogOut size={18} /> Sign out</button>
          <button className="danger-action full" onClick={clearRecords}>Clear saved records</button>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [prefs, setPrefs] = useState(() => loadJson(PREF_KEY, { welcomed: false }));
  const [profile, setProfile] = useState(() => loadJson(PROFILE_KEY, emptyProfile));
  const [editingProfile, setEditingProfile] = useState(false);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [records, setRecords] = useState(() => loadJson(STORAGE_KEY, []));
  const [entry, setEntry] = useState(() => {
    const saved = loadJson(STORAGE_KEY, []);
    return saved.find((record) => record.date === emptyEntry.date) || emptyEntry;
  });
  const [tab, setTab] = useState("home");

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => b.date.localeCompare(a.date)),
    [records]
  );

  React.useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return undefined;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });

    return () => subscription.subscription.unsubscribe();
  }, []);

  function saveEntry() {
    const next = [entry, ...records.filter((record) => record.date !== entry.date)]
      .sort((a, b) => b.date.localeCompare(a.date));
    setRecords(next);
    saveJson(STORAGE_KEY, next);
    setTab("home");
  }

  function continueApp() {
    const next = { ...prefs, welcomed: true };
    setPrefs(next);
    saveJson(PREF_KEY, next);
  }

  function saveProfile(nextProfile) {
    setProfile(nextProfile);
    saveJson(PROFILE_KEY, nextProfile);
    setEditingProfile(false);
  }

  function clearRecords() {
    setRecords([]);
    setEntry(emptyEntry);
    saveJson(STORAGE_KEY, []);
  }

  async function signOut() {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setSession(null);
  }

  if (!prefs.welcomed) {
    return <WelcomeScreen onContinue={continueApp} />;
  }

  if (authLoading) {
    return (
      <main className="welcome-screen">
        <div className="phone-shell auth-shell loading-shell">
          <div className="brand-mark"><Dumbbell size={18} /></div>
          <h1>Checking login...</h1>
        </div>
      </main>
    );
  }

  if (!session) {
    return <AuthScreen onAuthenticated={setSession} />;
  }

  if (editingProfile || !profile.name) {
    return <ProfileSetup initialProfile={{ ...profile, email: profile.email || session.user.email || "" }} onSave={saveProfile} />;
  }

  return (
    <div className="app-shell">
      <div className="phone-shell">
        <header className="app-header">
          <div>
            <div className="brand-row">
              <span className="brand-mark"><Dumbbell size={14} /></span>
              <p className="eyebrow">{BRAND_NAME}</p>
            </div>
            <h1>{profile.name}</h1>
          </div>
          <div className="date-chip">{new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short" }).format(new Date())}</div>
        </header>

        {tab === "home" && <Dashboard records={sortedRecords} todayEntry={entry} setTab={setTab} profile={profile} />}
        {tab === "tracking" && <Tracking entry={entry} setEntry={setEntry} onSave={saveEntry} records={sortedRecords} />}
        {tab === "history" && <HistoryView records={sortedRecords} />}
        {tab === "plan" && <PlanView />}
        {tab === "settings" && (
          <SettingsView
            profile={profile}
            userEmail={session.user.email}
            clearRecords={clearRecords}
            editProfile={() => setEditingProfile(true)}
            onSignOut={signOut}
            resetWelcome={() => {
              const next = { welcomed: false };
              setPrefs(next);
              saveJson(PREF_KEY, next);
            }}
          />
        )}

        <nav className="bottom-nav">
          {[
            ["home", Home, "Home"],
            ["tracking", BarChart3, "Track"],
            ["history", History, "History"],
            ["plan", Target, "Plan"],
            ["settings", Settings, "More"],
          ].map(([id, Icon, label]) => (
            <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)} aria-label={label}>
              <Icon size={20} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
