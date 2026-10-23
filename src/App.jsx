import React, { useEffect, useMemo, useState } from "react";
import { Dumbbell } from "lucide-react";
import {
  BRAND_NAME,
  defaultProfile,
  PREF_KEY,
  PROFILE_KEY,
  STORAGE_KEY,
} from "./constants/fitnessData";
import { getStreak } from "./utils/calculations";
import { loadJson, saveJson } from "./utils/storage";
import { isSupabaseConfigured, supabase } from "./supabaseClient";

// Layout & Lenis Components
import LenisProvider from "./components/layout/LenisProvider";
import LenisScrollbar from "./components/layout/LenisScrollbar";
import LenisControlPanel from "./components/common/LenisControlPanel";
import LenisVelocityTicker from "./components/common/LenisVelocityTicker";
import FitwithAI from "./components/common/FitwithAI";
import DesktopHeader from "./components/layout/DesktopHeader";
import MobileHeader from "./components/layout/MobileHeader";
import BottomNav from "./components/layout/BottomNav";

// Views
import WelcomeScreen from "./components/views/WelcomeScreen";
import AuthScreen from "./components/views/AuthScreen";
import ProfileSetup from "./components/views/ProfileSetup";
import DashboardView from "./components/views/DashboardView";
import MealCornerView from "./components/views/MealCornerView";
import TrackingView from "./components/views/TrackingView";
import PlanView from "./components/views/PlanView";
import ReelsExploreView from "./components/views/ReelsExploreView";
import HistoryView from "./components/views/HistoryView";
import SubscriptionView from "./components/views/SubscriptionView";
import SettingsView from "./components/views/SettingsView";
import GymArenaView from "./components/views/GymArenaView";
import { ARENA_XP_KEY } from "./constants/arenaData";

const emptyDailyEntry = {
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

export default function App() {
  const urlParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const forceScreen = urlParams?.get("screen");
  const forceTab = urlParams?.get("tab");

  const [prefs, setPrefs] = useState(() => {
    if (forceScreen === "welcome") return { welcomed: false };
    if (forceScreen || forceTab) return { welcomed: true };
    return loadJson(PREF_KEY, { welcomed: false });
  });
  const [profile, setProfile] = useState(() => loadJson(PROFILE_KEY, defaultProfile));
  const [editingProfile, setEditingProfile] = useState(() => forceScreen === "profile");
  const [session, setSession] = useState(() => {
    if (forceScreen === "auth") return null;
    if (forceTab || forceScreen === "app" || forceScreen === "profile") {
      return {
        user: {
          email: "alex.shred@fitwithx.com",
          user_metadata: { full_name: "Alex Rivera" },
        },
      };
    }
    return loadJson("fitwith_x_session", null);
  });
  const [authLoading, setAuthLoading] = useState(() => (forceTab || forceScreen ? false : true));
  const [records, setRecords] = useState(() => loadJson(STORAGE_KEY, []));
  const [tab, setTab] = useState(() => forceTab || "home");
  const [arenaXp, setArenaXp] = useState(() => loadJson(ARENA_XP_KEY, 420));
  const [floorToast, setFloorToast] = useState("");
  const [todayEntry, setTodayEntry] = useState(() => {
    const saved = loadJson(STORAGE_KEY, []);
    return (
      saved.find((record) => record.date === emptyDailyEntry.date) || emptyDailyEntry
    );
  });

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => b.date.localeCompare(a.date)),
    [records]
  );

  const streak = useMemo(() => getStreak(sortedRecords), [sortedRecords]);

  // Theme Management (Light & Dark)
  const [theme, setTheme] = useState(() => loadJson("fitwith_x_theme", "dark"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveJson("fitwith_x_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((curr) => (curr === "dark" ? "light" : "dark"));
  };

  // Auth initialization
  useEffect(() => {
    if (forceTab || forceScreen) {
      setAuthLoading(false);
      return undefined;
    }
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return undefined;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data?.session || null);
      setAuthLoading(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession);
        setAuthLoading(false);
      }
    );

    return () => subscription?.subscription?.unsubscribe();
  }, []);

  function grantXp(amount, message) {
    const next = Number(arenaXp || 0) + amount;
    setArenaXp(next);
    saveJson(ARENA_XP_KEY, next);
    if (message) {
      setFloorToast(message);
      window.setTimeout(() => setFloorToast(""), 2800);
    }
  }

  function saveEntry() {
    const next = [
      todayEntry,
      ...records.filter((record) => record.date !== todayEntry.date),
    ].sort((a, b) => b.date.localeCompare(a.date));

    setRecords(next);
    saveJson(STORAGE_KEY, next);
    grantXp(35, "+35 XP · Session locked into the arena");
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

  function updateProfile(nextProfile) {
    setProfile(nextProfile);
    saveJson(PROFILE_KEY, nextProfile);
  }

  function clearRecords() {
    setRecords([]);
    setTodayEntry(emptyDailyEntry);
    saveJson(STORAGE_KEY, []);
  }

  async function signOut() {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setSession(null);
  }

  // First time onboarding check
  if (!prefs.welcomed) {
    return (
      <LenisProvider>
        <LenisScrollbar />
        <WelcomeScreen onContinue={continueApp} theme={theme} toggleTheme={toggleTheme} />
      </LenisProvider>
    );
  }

  // Auth loading state
  if (authLoading) {
    return (
      <main className="welcome-screen-root">
        <div className="auth-loading-card glass-card">
          <div className="brand-mark animate-spin-slow">
            <Dumbbell size={24} />
          </div>
          <h2>Loading {BRAND_NAME}...</h2>
          <p>Synchronizing your performance profile</p>
        </div>
      </main>
    );
  }

  // Auth screen
  if (!session) {
    return (
      <LenisProvider>
        <LenisScrollbar />
        <AuthScreen onAuthenticated={setSession} theme={theme} toggleTheme={toggleTheme} />
      </LenisProvider>
    );
  }

  // Profile setup / calibration
  if (editingProfile || !profile.name) {
    return (
      <LenisProvider>
        <LenisScrollbar />
        <ProfileSetup
          initialProfile={{
            ...profile,
            email: profile.email || session.user?.email || "",
          }}
          onSave={saveProfile}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      </LenisProvider>
    );
  }

  return (
    <LenisProvider>
      {/* Signature Lenis Scrollbar on the right */}
      <LenisScrollbar />

      <div className="app-viewport-root">
        {/* Desktop Top Header (Visible on Desktop / Web >= 992px) */}
        <DesktopHeader
          activeTab={tab}
          setTab={setTab}
          profile={profile}
          onUpdateProfile={updateProfile}
          streak={streak}
          onSignOut={signOut}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        {/* Mobile Header (Visible on Mobile < 992px) */}
        <MobileHeader
          profile={profile}
          onUpdateProfile={updateProfile}
          streak={streak}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        {/* Kinetic Lenis Velocity Ticker */}
        <LenisVelocityTicker />

        {/* Main Application Content Container */}
        <main className="app-main-content">
          <div className="app-responsive-shell">
            {tab === "home" && (
              <DashboardView
                records={sortedRecords}
                todayEntry={todayEntry}
                setTodayEntry={setTodayEntry}
                setTab={setTab}
                profile={profile}
                onUpdateProfile={updateProfile}
                xp={arenaXp}
              />
            )}

            {tab === "arena" && (
              <GymArenaView
                profile={profile}
                setTab={setTab}
                xp={arenaXp}
                onBookClass={(cls) =>
                  grantXp(20, `+20 XP · ${cls.name} locked at ${cls.time}`)
                }
                onClaimAd={(ad) => grantXp(12, `+12 XP · ${ad.brand} drop claimed`)}
              />
            )}

            {tab === "meals" && (
              <MealCornerView
                todayEntry={todayEntry}
                setTodayEntry={setTodayEntry}
                profile={profile}
              />
            )}

            {tab === "plan" && (
              <PlanView profile={profile} onUpdateProfile={updateProfile} />
            )}

            {tab === "reels" && <ReelsExploreView />}

            {tab === "tracking" && (
              <TrackingView
                entry={todayEntry}
                setEntry={setTodayEntry}
                onSave={saveEntry}
                records={sortedRecords}
                profile={profile}
              />
            )}

            {tab === "history" && (
              <HistoryView records={sortedRecords} profile={profile} />
            )}

            {tab === "subscribe" && (
              <SubscriptionView
                profile={profile}
                onUpdateProfile={updateProfile}
              />
            )}

            {tab === "settings" && (
              <SettingsView
                profile={profile}
                onUpdateProfile={updateProfile}
                userEmail={session.user?.email}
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
          </div>
        </main>

        {/* 24/7 AI Fitness & Nutrition Copilot Assistant */}
        <FitwithAI profile={profile} todayEntry={todayEntry} />

        {/* Floating Lenis Engine HUD */}
        <LenisControlPanel />

        {/* Mobile Bottom Navigation (Visible on Mobile < 992px) */}
        <BottomNav activeTab={tab} setTab={setTab} />

        {floorToast && <div className="floor-toast">{floorToast}</div>}
      </div>
    </LenisProvider>
  );
}
