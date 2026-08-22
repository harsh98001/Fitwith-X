import React from "react";
import { BadgeCheck, Calendar, Dumbbell, Flame } from "lucide-react";
import { BRAND_NAME } from "../../constants/fitnessData";
import { formatShortDate, getInitials } from "../../utils/formatters";
import UserPersonaSelector from "../common/UserPersonaSelector";

export default function MobileHeader({ profile, onUpdateProfile, streak = 0 }) {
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
            <span className="eyebrow">{BRAND_NAME}</span>
            <div className="mobile-greeting-row">
              <h1 className="mobile-user-greeting">{profile.name || "Athlete"}</h1>
              {profile?.hasBlueTick && (
                <BadgeCheck size={16} color="var(--volt)" className="blue-tick-badge" />
              )}
            </div>
          </div>
        </div>

        <div className="mobile-header-meta">
          <div className="mobile-streak-chip">
            <Flame size={14} color="var(--track-red)" />
            <span>{streak}d</span>
          </div>
          <div className="date-chip">
            <Calendar size={12} />
            <span>{formatShortDate(new Date().toISOString().slice(0, 10))}</span>
          </div>
        </div>
      </div>

      <div className="mobile-header-persona-bar">
        <UserPersonaSelector profile={profile} onUpdateProfile={onUpdateProfile} compact />
      </div>
    </header>
  );
}
