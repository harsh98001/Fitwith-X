import React from "react";
import {
  Activity,
  ArrowRight,
  Box,
  Compass,
  Cpu,
  Dumbbell,
  Layers,
  Moon,
  Play,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Zap,
} from "lucide-react";
import { BRAND_NAME } from "../../constants/fitnessData";
import { CINEMA_VIDEOS } from "../../constants/arenaData";
import GymScene3D from "../scene/GymScene3D";
import CinematicVideo from "../common/CinematicVideo";

export default function WelcomeScreen({ onContinue, theme = "dark", toggleTheme }) {
  return (
    <main className="welcome-screen-root welcome-cinematic">
      <CinematicVideo
        src={CINEMA_VIDEOS.welcome}
        poster={CINEMA_VIDEOS.welcomePoster}
      />
      <div className="welcome-backdrop-glow" />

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

      <div className="welcome-cinematic-grid">
        <div className="welcome-container glass-card glass-card-3d">
          <div className="welcome-pill-row">
            <div className="client-pill">
              <Sparkles size={14} />
              Precision Athletic System · Enterprise Suite
            </div>
            <span className="welcome-version-badge">PRO v3.0</span>
          </div>

          <div className="welcome-hero-content">
            <div className="welcome-brand-mark">
              <Dumbbell size={28} />
            </div>
            <p className="eyebrow">High Performance Athletics & Telemetry</p>
            <h1 className="welcome-main-title">
              INTELLIGENT ATHLETIC CONDITIONING{" "}
              <span className="text-highlight">{BRAND_NAME}</span>
            </h1>
            <p className="welcome-description">
              Engineered for athletes demanding absolute precision — spatial 3D studio telemetry,
              real-time biomechanical logging, metabolic nutrition engine, and an automated athletic copilot.
            </p>

            <div className="welcome-perks-grid">
              <div className="welcome-perk-card glass-card-3d">
                <Box size={20} color="var(--volt)" />
                <div>
                  <strong>Biomechanical 3D Studio</strong>
                  <span>Interactive spatial visualization of calibrated equipment & loads</span>
                </div>
              </div>
              <div className="welcome-perk-card glass-card-3d">
                <Activity size={20} color="var(--track-red)" />
                <div>
                  <strong>Biometric Telemetry Engine</strong>
                  <span>Precision tracking of volume, cardiac zones, and daily readiness</span>
                </div>
              </div>
              <div className="welcome-perk-card glass-card-3d">
                <Layers size={20} color="var(--lime)" />
                <div>
                  <strong>Adaptive Nutrition Protocol</strong>
                  <span>Macronutrient synthesis calibrated to athletic training splits</span>
                </div>
              </div>
              <div className="welcome-perk-card glass-card-3d">
                <Cpu size={20} color="var(--amber)" />
                <div>
                  <strong>24/7 Athletic Copilot</strong>
                  <span>Instant biomechanical cues, plateau mitigation, and recovery pacing</span>
                </div>
              </div>
            </div>
          </div>

          <button className="primary-action welcome-cta-btn" onClick={onContinue}>
            <span>Launch Performance Studio</span>
            <ArrowRight size={20} />
          </button>
          <p className="welcome-guest-hint">
            <ShieldCheck size={14} /> Instant guest preview available · Enterprise sync ready
          </p>
        </div>

        <aside className="welcome-3d-panel glass-card-3d">
          <GymScene3D mode="hero" />
          <div className="welcome-3d-caption">
            <span className="eyebrow">Realtime WebGL</span>
            <strong>Interactive apparatus floor & calibrated loading zones.</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
