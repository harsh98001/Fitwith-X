import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Dumbbell,
  KeyRound,
  Lock,
  Mail,
  Moon,
  Sun,
  User,
  Zap,
} from "lucide-react";
import { BRAND_NAME } from "../../constants/fitnessData";
import { CINEMA_VIDEOS } from "../../constants/arenaData";
import { isSupabaseConfigured, supabase } from "../../supabaseClient";
import CinematicVideo from "../common/CinematicVideo";

export default function AuthScreen({ onAuthenticated, theme = "dark", toggleTheme }) {
  const [mode, setMode] = useState("login"); // 'login' | 'signup'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitAuth(event) {
    event.preventDefault();
    setStatus("");

    if (!isSupabaseConfigured) {
      setStatus(
        "Supabase is not configured yet. Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const authRequest =
        mode === "login"
          ? supabase.auth.signInWithPassword({
              email: email.trim(),
              password: password,
            })
          : supabase.auth.signUp({
              email: email.trim(),
              password: password,
              options: {
                data: { full_name: fullName.trim() },
              },
            });

      const { data, error } = await authRequest;
      setIsSubmitting(false);

      if (error) {
        setStatus(error.message);
        return;
      }

      if (data?.session) {
        onAuthenticated(data.session);
        return;
      }

      setStatus(
        "Account created! Please check your email to confirm your sign up, then log in."
      );
      setMode("login");
    } catch (err) {
      setIsSubmitting(false);
      setStatus(err.message || "An unexpected error occurred during authentication.");
    }
  }

  // Instant Guest/Demo Bypass
  function handleGuestLogin() {
    onAuthenticated({
      user: {
        email: "alex.shred@fitwithx.com",
        user_metadata: {
          full_name: "Alex Rivera",
          fitness_goal: "⚡ Fat Loss & Shred",
        },
      },
    });
  }

  return (
    <div className="cult-auth-screen-overlay">
      <CinematicVideo
        src={CINEMA_VIDEOS.auth}
        poster={CINEMA_VIDEOS.authPoster}
        className="auth-cinema-bg"
      />

      {/* Floating Theme Switcher */}
      <div className="welcome-theme-toggle-dock">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={theme === "dark" ? "Switch to Light Studio Theme" : "Switch to Dark Obsidian Theme"}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>

      {/* Blurred Background Fitness Website Mock */}
      <div className="cult-auth-bg-mock">
        <div className="mock-site-navbar">
          <div className="mock-brand">
            <span className="mock-star">◈</span> fitwith.x
          </div>
          <div className="mock-nav-items">
            <span>DASHBOARD</span>
            <span>NUTRITION</span>
            <span>TRAINING</span>
            <span>REELS</span>
            <span>TELEMETRY</span>
            <span>ANALYTICS</span>
          </div>
          <div className="mock-get-pass">MEMBERSHIP</div>
        </div>
        <div className="mock-hero-layer" />
      </div>

      {/* Centered Glassmorphic Login / Signup Card */}
      <div className="cult-login-modal-card">
        {/* Brand Header */}
        <div className="cult-modal-brand-head">
          <div className="cult-radiant-emblem">
            <div className="emblem-dot dot-1" />
            <div className="emblem-dot dot-2" />
            <div className="emblem-dot dot-3" />
            <div className="emblem-dot dot-4" />
            <div className="emblem-dot dot-5" />
            <div className="emblem-figure">
              <span className="figure-head" />
              <span className="figure-arms" />
              <span className="figure-body" />
            </div>
          </div>
          <h2 className="cult-modal-logo-text">
            fitwith<span className="logo-dot">.</span>x
          </h2>
          <span className="cult-supabase-badge">
            {isSupabaseConfigured ? "Enterprise Supabase Auth Active" : "Demo Guest Mode Enabled"}
          </span>
        </div>

        {/* Login / Sign up Tab Switcher */}
        <div className="cult-auth-mode-bar" role="tablist">
          <button
            type="button"
            className={`cult-auth-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => {
              setMode("login");
              setStatus("");
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`cult-auth-tab ${mode === "signup" ? "active" : ""}`}
            onClick={() => {
              setMode("signup");
              setStatus("");
            }}
          >
            Sign up
          </button>
        </div>

        {/* Status / Error Message */}
        {status && (
          <div className={`cult-status-alert ${status.includes("Account created") ? "success" : "error"}`}>
            {status.includes("Account created") ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{status}</span>
          </div>
        )}

        {/* Authentication Form */}
        <form className="cult-modal-form" onSubmit={submitAuth}>
          {mode === "signup" && (
            <div className="cult-input-line-group">
              <User size={16} className="input-line-icon" />
              <input
                type="text"
                className="cult-line-input"
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                autoFocus
              />
            </div>
          )}

          <div className="cult-input-line-group">
            <Mail size={16} className="input-line-icon" />
            <input
              type="email"
              className="cult-line-input"
              placeholder="Email id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus={mode === "login"}
            />
          </div>

          <div className="cult-input-line-group">
            <Lock size={16} className="input-line-icon" />
            <input
              type="password"
              className="cult-line-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Primary Supabase Action Button */}
          <button type="submit" className="cult-continue-btn" disabled={isSubmitting}>
            {isSubmitting
              ? "PLEASE WAIT..."
              : mode === "login"
              ? "LOG IN TO FITWITH X"
              : "CREATE SUPABASE ACCOUNT"}
          </button>

          {/* Demo Guest Preview Button */}
          <button
            type="button"
            className="secondary-action full auth-guest-preview-btn"
            onClick={handleGuestLogin}
          >
            <Zap size={15} color="var(--volt)" /> Continue as Guest Preview
          </button>

          {/* Terms Footer */}
          <p className="cult-terms-disclaimer">
            * By Continuing you agree to the <strong>Terms of Services</strong> and{" "}
            <strong>Privacy policy</strong>.
          </p>
        </form>
      </div>
    </div>
  );
}
