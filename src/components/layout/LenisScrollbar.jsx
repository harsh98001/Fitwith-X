import React from "react";
import { useLenisScroll } from "./LenisProvider";

export default function LenisScrollbar() {
  const { progress, velocity } = useLenisScroll();

  return (
    <div className="lenis-custom-scrollbar" aria-hidden="true">
      <div className="lenis-scrollbar-track">
        <div
          className="lenis-scrollbar-thumb"
          style={{
            top: `${progress * 100}%`,
            transform: `translateY(-${progress * 100}%) scaleY(${1 + Math.min(1.5, Math.abs(velocity) * 0.15)})`,
          }}
        />
      </div>
      <div className="lenis-scroll-badge">
        <span>{Math.round(progress * 100)}%</span>
      </div>
    </div>
  );
}
