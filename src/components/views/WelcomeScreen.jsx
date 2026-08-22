import React from "react";
import { ArrowRight, Dumbbell, ShieldCheck, Sparkles, Target, Zap } from "lucide-react";
import { BRAND_NAME } from "../../constants/fitnessData";

export default function WelcomeScreen({ onContinue }) {
  return (
    <main className="welcome-screen-root">
      <div className="welcome-backdrop-glow" />
      <div className="welcome-container glass-card">
        <div className="welcome-pill-row">
          <div className="client-pill">
            <Sparkles size={14} />
            Next-Gen Performance Tracker
          </div>
          <span className="welcome-version-badge">v2.0 PRO</span>
        </div>

        <div className="welcome-hero-content">
          <div className="welcome-brand-mark">
            <Dumbbell size={32} />
          </div>
          <p className="eyebrow">Unlock Elite Athletic Potential</p>
          <h1 className="welcome-main-title">
            TRANSFORM YOUR BODY WITH <span className="text-highlight">{BRAND_NAME}</span>
          </h1>
          <p className="welcome-description">
            Experience high-precision workout tracking, tailored macro targets, real-time biometrics, and dynamic goal modes engineered for peak human performance.
          </p>

          <div className="welcome-perks-grid">
            <div className="welcome-perk-card">
              <Zap size={20} color="#e6402c" />
              <div>
                <strong>Dynamic Persona Engine</strong>
                <span>Instant calorie & macro recalculation for 6 goal modes</span>
              </div>
            </div>
            <div className="welcome-perk-card">
              <Target size={20} color="#2fd3c6" />
              <div>
                <strong>Video Form & Split Library</strong>
                <span>PPL, Upper/Lower, Bro Split, and Calisthenics</span>
              </div>
            </div>
            <div className="welcome-perk-card">
              <ShieldCheck size={20} color="#f2a63d" />
              <div>
                <strong>Live Biometric Readiness</strong>
                <span>Real-time cardiovascular & recovery tracking</span>
              </div>
            </div>
          </div>
        </div>

        <button className="primary-action welcome-cta-btn" onClick={onContinue}>
          <span>Get Started & Setup Profile</span>
          <ArrowRight size={22} />
        </button>
      </div>
    </main>
  );
}
