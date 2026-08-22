import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";

const LenisContext = createContext({
  lenis: null,
  scroll: 0,
  velocity: 0,
  progress: 0,
  settings: { duration: 1.2, smoothWheel: true, lerp: 0.1 },
  updateSettings: () => {},
});

export const useLenisScroll = () => useContext(LenisContext);

export default function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    scroll: 0,
    velocity: 0,
    progress: 0,
  });

  const [settings, setSettings] = useState({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 1.1,
    touchMultiplier: 1.8,
    lerp: 0.08,
  });

  useEffect(() => {
    // Initialize Lenis exactly like lenis.dev
    const lenis = new Lenis({
      duration: settings.duration,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: settings.smoothWheel,
      wheelMultiplier: settings.wheelMultiplier,
      touchMultiplier: settings.touchMultiplier,
      infinite: false,
    });

    lenisRef.current = lenis;

    // Listen to scroll events
    lenis.on("scroll", (e) => {
      setScrollState({
        scroll: Math.round(e.scroll || window.scrollY || 0),
        velocity: Number((e.velocity || 0).toFixed(2)),
        progress: Number((e.progress || 0).toFixed(3)),
      });
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const animId = requestAnimationFrame(raf);

    // Global accessibility
    window.__lenis = lenis;

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
    };
  }, [settings]);

  const updateSettings = (newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <LenisContext.Provider
      value={{
        lenis: lenisRef.current,
        scroll: scrollState.scroll,
        velocity: scrollState.velocity,
        progress: scrollState.progress,
        settings,
        updateSettings,
      }}
    >
      <div className="lenis-root">{children}</div>
    </LenisContext.Provider>
  );
}
