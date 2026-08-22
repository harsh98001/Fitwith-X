import React, { useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Gauge,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";
import { useLenisScroll } from "../layout/LenisProvider";

export default function LenisControlPanel() {
  const { lenis, scroll, velocity, progress, settings, updateSettings } = useLenisScroll();
  const [isExpanded, setIsExpanded] = useState(false);

  function scrollToTop() {
    if (lenis) lenis.scrollTo(0, { duration: 1.5 });
  }

  function scrollToBottom() {
    if (lenis) lenis.scrollTo(document.body.scrollHeight, { duration: 1.8 });
  }

  return (
    <div className={`lenis-hud-panel glass-card ${isExpanded ? "expanded" : ""}`}>
      <div className="lenis-hud-pill" onClick={() => setIsExpanded((prev) => !prev)}>
        <div className="lenis-hud-live-dot" />
        <div className="lenis-hud-stats">
          <span className="hud-title">LENIS ENGINE</span>
          <span className="hud-metric">{scroll}px</span>
          <span className="hud-sep">|</span>
          <span className="hud-metric">v: {velocity}</span>
          <span className="hud-sep">|</span>
          <span className="hud-metric">{Math.round(progress * 100)}%</span>
        </div>
        <ChevronDown size={14} className={`hud-chevron ${isExpanded ? "rotate" : ""}`} />
      </div>

      {isExpanded && (
        <div className="lenis-hud-body">
          <div className="hud-section-title">
            <Sliders size={13} /> Smooth Momentum Controls
          </div>

          <div className="hud-control-row">
            <span>Scroll Duration</span>
            <div className="hud-btn-group">
              {[0.8, 1.2, 1.6, 2.0].map((dur) => (
                <button
                  key={dur}
                  className={`hud-btn ${settings.duration === dur ? "active" : ""}`}
                  onClick={() => updateSettings({ duration: dur })}
                >
                  {dur}s
                </button>
              ))}
            </div>
          </div>

          <div className="hud-control-row">
            <span>Smooth Physics</span>
            <div className="hud-btn-group">
              <button
                className={`hud-btn ${settings.smoothWheel ? "active" : ""}`}
                onClick={() => updateSettings({ smoothWheel: true })}
              >
                ON (Inertia)
              </button>
              <button
                className={`hud-btn ${!settings.smoothWheel ? "active" : ""}`}
                onClick={() => updateSettings({ smoothWheel: false })}
              >
                OFF
              </button>
            </div>
          </div>

          <div className="hud-actions-row">
            <button className="hud-nav-btn" onClick={scrollToTop}>
              <ArrowUp size={13} /> Scroll Top
            </button>
            <button className="hud-nav-btn" onClick={scrollToBottom}>
              <ArrowDown size={13} /> Scroll Bottom
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
