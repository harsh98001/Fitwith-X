import React from "react";
import {
  BadgeCheck,
  BarChart3,
  Calendar,
  Crown,
  Dumbbell,
  Flame,
  History,
  Home,
  LogOut,
  MapPin,
  Settings,
  Sparkles,
  Target,
  Tv,
  User,
  Utensils,
  Zap,
} from "lucide-react";
import { BRAND_NAME } from "../../constants/fitnessData";
import { formatShortDate, getInitials } from "../../utils/formatters";
import UserPersonaSelector from "../common/UserPersonaSelector";

export default function DesktopHeader({
  activeTab,
  setTab,
  profile,
  onUpdateProfile,
  streak = 0,
  onSignOut,
}) {
  const navItems = [
    { id: "home", label: "FITNESS", icon: Home },
    { id: "arena", label: "3D ARENA", icon: Dumbbell },
    { id: "meals", label: "MEAL CORNER", icon: Utensils },
    { id: "plan", label: "WORKOUTS", icon: Target },
    { id: "reels", label: "REELS", icon: Tv },
    { id: "tracking", label: "TRACKER", icon: BarChart3 },
    { id: "history", label: "ANALYTICS", icon: History },
  ];

  const initials = getInitials(profile?.name);

  return (
    <header className="cult-desktop-header">
      <div className="cult-header-inner">
        {/* Left: Brand & Logo */}
        <div className="cult-brand-section">
          <div className="cult-logo-btn" onClick={() => setTab("home")}>
            <div className="cult-starburst-icon">
              <span className="star-arm arm-1" />
              <span className="star-arm arm-2" />
              <span className="star-arm arm-3" />
              <span className="star-arm arm-4" />
            </div>
            <div className="cult-brand-text">
              <strong className="brand-word">fitwith<span className="brand-dot">.</span>x</strong>
            </div>
          </div>
        </div>

        {/* Center: Aesthetic Navigation Links (Cult.fit Style) */}
        <nav className="cult-nav-links" aria-label="Main Navigation">
          {navItems.map(({ id, label }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                className={`cult-nav-item ${isActive ? "active" : ""}`}
                onClick={() => setTab(id)}
              >
                <span>{label}</span>
                {isActive && <div className="cult-active-indicator" />}
              </button>
            );
          })}
        </nav>

        {/* Right: Persona Switcher, Streak, Get Pass CTA, and Profile */}
        <div className="cult-header-right">
          {/* Quick Persona Switcher */}
          <div className="cult-persona-pill-wrap">
            <UserPersonaSelector profile={profile} onUpdateProfile={onUpdateProfile} compact />
          </div>

          {/* Streak Badge */}
          <div className="cult-streak-pill" title={`${streak} consecutive days logged`}>
            <Flame size={14} className="cult-flame-icon" />
            <span>{streak}d</span>
          </div>

          {/* Membership CTA Button (Like Cult.fit GET APP) */}
          <button
            className={`cult-pass-btn ${activeTab === "subscribe" ? "active" : ""}`}
            onClick={() => setTab("subscribe")}
          >
            <Crown size={13} />
            <span>GET PASS</span>
          </button>

          {/* User Profile Avatar */}
          <button
            className="cult-user-profile-btn"
            onClick={() => setTab("settings")}
            title="Profile & Settings"
          >
            {profile?.profilePic ? (
              <img
                src={profile.profilePic}
                alt={profile.name}
                className="cult-user-avatar-img"
              />
            ) : (
              <div className="cult-user-avatar-fallback">{initials}</div>
            )}
            {profile?.hasBlueTick && (
              <BadgeCheck size={15} className="cult-verified-icon" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
