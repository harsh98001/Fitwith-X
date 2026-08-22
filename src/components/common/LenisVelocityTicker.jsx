import React from "react";
import { Sparkles, Zap } from "lucide-react";
import { useLenisScroll } from "../layout/LenisProvider";

export default function LenisVelocityTicker() {
  const { velocity } = useLenisScroll();

  const skewDeg = Math.max(-6, Math.min(6, velocity * 1.2));

  return (
    <div
      className="lenis-marquee-wrapper"
      style={{
        transform: `skewX(${skewDeg}deg)`,
        transition: "transform 0.15s ease-out",
      }}
    >
      <div className="lenis-marquee-track">
        <div className="lenis-marquee-content">
          <span>FITWITH X</span>
          <span className="ticker-bullet">•</span>
          <span>LENIS SMOOTH MOMENTUM</span>
          <span className="ticker-bullet">•</span>
          <span>HIGH PERFORMANCE ATHLETICS</span>
          <span className="ticker-bullet">•</span>
          <span>6 DYNAMIC GOAL MODES</span>
          <span className="ticker-bullet">•</span>
          <span>REAL-TIME BIOMETRICS</span>
          <span className="ticker-bullet">•</span>
          <span>30-DAY SHRED CHALLENGE</span>
          <span className="ticker-bullet">•</span>
        </div>
        <div className="lenis-marquee-content" aria-hidden="true">
          <span>FITWITH X</span>
          <span className="ticker-bullet">•</span>
          <span>LENIS SMOOTH MOMENTUM</span>
          <span className="ticker-bullet">•</span>
          <span>HIGH PERFORMANCE ATHLETICS</span>
          <span className="ticker-bullet">•</span>
          <span>6 DYNAMIC GOAL MODES</span>
          <span className="ticker-bullet">•</span>
          <span>REAL-TIME BIOMETRICS</span>
          <span className="ticker-bullet">•</span>
          <span>30-DAY SHRED CHALLENGE</span>
          <span className="ticker-bullet">•</span>
        </div>
      </div>
    </div>
  );
}
