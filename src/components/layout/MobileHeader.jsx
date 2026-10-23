import React from "react";
import { BadgeCheck, Calendar, Dumbbell, Flame, Moon, Sun } from "lucide-react";
import { BRAND_NAME } from "../../constants/fitnessData";
import { formatShortDate, getInitials } from "../../utils/formatters";
import UserPersonaSelector from "../common/UserPersonaSelector";

export default function MobileHeader({ profile, onUpdateProfile, streak = 0, theme = "dark", toggleTheme }) {
  const initials = getInitials(profile.name);

  return (
    <header className="mobile-app-header">
      <div className="mobile-header-top">
        <div className="mobile-brand-box">
          {profile?.profilePic ? (
            <img src={profile.profilePic} alt={profile.name} className="mobile-brand-avatar-img" />
          ) : (
            <span className="brand-mark">
              <Dumbbell size={16} />
            </span>
          )}
          <div className="mobile-brand-text">
            <span className="eyebrow">ELITE ATHLETICS</span>
            <div className="mobile-greeting-row">
              <h1 className="mobile-user-greeting">{profile.name || "Athlete"}</h1>
              {profile?.hasBlueTick && (
                <BadgeCheck size={16} color="var(--volt)" className="blue-tick-badge" />
              )}
            </div>
          </div>
        </div>

        <div className="mobile-header-meta">
          <button
            type="button"
            className="theme-toggle-btn small"
            onClick={toggleTheme}
            aria-label="Toggle visual theme"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <div className="mobile-streak-chip">
            <Flame size={14} color="var(--track-red)" />
            <span>{streak}d</span>
          </div>
        </div>
      </div>

      <div className="mobile-header-persona-bar">
        <UserPersonaSelector profile={profile} onUpdateProfile={onUpdateProfile} compact />
      </div>
    </header>
  );
}
