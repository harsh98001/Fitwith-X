import React from "react";
import {
  BarChart3,
  Crown,
  History,
  Home,
  Settings,
  Target,
  Tv,
  Utensils,
} from "lucide-react";

export default function BottomNav({ activeTab, setTab }) {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "meals", label: "Meals", icon: Utensils },
    { id: "plan", label: "Plan", icon: Target },
    { id: "reels", label: "Reels", icon: Tv },
    { id: "tracking", label: "Track", icon: BarChart3 },
    { id: "subscribe", label: "Pass", icon: Crown },
    { id: "settings", label: "Profile", icon: Settings },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            className={`bottom-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setTab(id)}
            aria-label={label}
          >
            <div className="nav-icon-wrap">
              <Icon size={18} />
              {isActive && <span className="nav-active-dot" />}
            </div>
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
