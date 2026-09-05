import React from "react";
import {
  ArrowRight,
  Box,
  Dumbbell,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { BRAND_NAME } from "../../constants/fitnessData";
import { CINEMA_VIDEOS } from "../../constants/arenaData";
import GymScene3D from "../scene/GymScene3D";
import CinematicVideo from "../common/CinematicVideo";

export default function WelcomeScreen({ onContinue }) {
  return (
    <main className="welcome-screen-root welcome-cinematic">
      <CinematicVideo
        src={CINEMA_VIDEOS.welcome}
        poster={CINEMA_VIDEOS.welcomePoster}
      />
      <div className="welcome-backdrop-glow" />

      <div className="welcome-cinematic-grid">
        <div className="welcome-container glass-card glass-card-3d">
          <div className="welcome-pill-row">
            <div className="client-pill">
              <Sparkles size={14} />
              Live 3D gym model · Hackathon build
            </div>
            <span className="welcome-version-badge">ARENA 3.0</span>
          </div>

          <div className="welcome-hero-content">
            <div className="welcome-brand-mark">
              <Dumbbell size={32} />
            </div>
            <p className="eyebrow">For gym lovers & daily gymmers</p>
            <h1 className="welcome-main-title">
              STEP INTO A WORKING{" "}
              <span className="text-highlight">{BRAND_NAME}</span> ARENA
            </h1>
            <p className="welcome-description">
              Neon 3D floor, cinematic training films, live class radar, PR wall,
              and a 24/7 copilot — built to feel like the gym is already running
              in your pocket.
            </p>

            <div className="welcome-perks-grid">
              <div className="welcome-perk-card glass-card-3d">
                <Box size={20} color="#00f0ff" />
                <div>
                  <strong>Interactive 3D Floor</strong>
                  <span>Orbit plates, racks, and combat lighting in real time</span>
                </div>
              </div>
              <div className="welcome-perk-card glass-card-3d">
                <Play size={20} color="#ff2a5f" />
                <div>
                  <strong>Unique Floor Films</strong>
                  <span>HD gym, boxing, and recovery loops on every surface</span>
                </div>
              </div>
              <div className="welcome-perk-card glass-card-3d">
                <Zap size={20} color="#00ff66" />
                <div>
                  <strong>XP + Live Classes</strong>
                  <span>Book sessions, climb athlete rank, claim partner drops</span>
                </div>
              </div>
              <div className="welcome-perk-card glass-card-3d">
                <Target size={20} color="#ffaa00" />
                <div>
                  <strong>Precision Training HUD</strong>
                  <span>Macros, rings, reels, and form copilot still onboard</span>
                </div>
              </div>
            </div>
          </div>

          <button className="primary-action welcome-cta-btn" onClick={onContinue}>
            <span>Enter the Arena</span>
            <ArrowRight size={22} />
          </button>
          <p className="welcome-guest-hint">
            <ShieldCheck size={14} /> Guest preview available after this screen
          </p>
        </div>

        <aside className="welcome-3d-panel glass-card-3d">
          <GymScene3D mode="hero" />
          <div className="welcome-3d-caption">
            <span className="eyebrow">Realtime WebGL</span>
            <strong>Move your pointer — the floor follows.</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
