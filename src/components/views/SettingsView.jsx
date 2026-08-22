import React, { useState } from "react";
import {
  AlertTriangle,
  AtSign,
  BadgeCheck,
  Camera,
  Crown,
  Dumbbell,
  Edit3,
  Globe,
  Layers,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Settings,
  Share2,
  Shield,
  Sparkles,
  Target,
  Trash2,
  Upload,
  User,
  Utensils,
} from "lucide-react";
import { getEffectiveTargets } from "../../utils/calculations";
import { getInitials } from "../../utils/formatters";
import UserPersonaSelector from "../common/UserPersonaSelector";

export default function SettingsView({
  profile,
  onUpdateProfile,
  resetWelcome,
  clearRecords,
  editProfile,
  userEmail,
  onSignOut,
}) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [photoUrlInput, setPhotoUrlInput] = useState(profile?.profilePic || "");
  const [instaInput, setInstaInput] = useState(profile?.instagramId || "");
  const [xInput, setXInput] = useState(profile?.xId || "");

  const targets = getEffectiveTargets(profile);
  const initials = getInitials(profile.name);

  function handleClear() {
    if (confirmClear) {
      clearRecords();
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 4000);
    }
  }

  function handleSaveSocials(e) {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      instagramId: instaInput,
      xId: xInput,
      profilePic: photoUrlInput,
    });
    setShowPhotoModal(false);
  }

  function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrlInput(reader.result);
        onUpdateProfile({
          ...profile,
          profilePic: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  }

  return (
    <div className="settings-view-content">
      {/* Profile Overview Card */}
      <section className="profile-overview-card glass-card">
        <div className="profile-card-top">
          <div className="avatar-huge-wrapper" onClick={() => setShowPhotoModal(true)}>
            {profile?.profilePic ? (
              <img src={profile.profilePic} alt={profile.name} className="avatar-huge-img" />
            ) : (
              <div className="avatar-huge">{initials}</div>
            )}
            <button className="avatar-change-overlay" aria-label="Change photo">
              <Camera size={18} />
            </button>
          </div>

          <div className="profile-meta-info">
            <div className="profile-name-row">
              <h2 className="profile-name-text">{profile.name}</h2>
              {profile?.hasBlueTick && (
                <span className="verified-blue-tick" title="Verified Cult Athlete">
                  <BadgeCheck size={20} color="var(--volt)" />
                </span>
              )}
            </div>

            <div className="profile-badges-row">
              <span className="profile-badge-pill membership">
                <Crown size={13} color="var(--amber)" /> Cult {profile?.subscriptionTier?.toUpperCase() || "PRO"} Tier
              </span>
              <span className="profile-badge-pill highlight">
                <Target size={13} /> {profile.goal}
              </span>
              <span className="profile-badge-pill">
                <Sparkles size={13} /> {profile.fitnessLevel || "Intermediate"}
              </span>
              <span className="profile-badge-pill">
                <Dumbbell size={13} /> {profile.workoutSplit || "PPL Split"}
              </span>
            </div>

            {/* Social Handles Badges */}
            <div className="profile-socials-row">
              {profile?.instagramId && (
                <span className="social-pill insta">
                  <AtSign size={12} /> IG: {profile.instagramId}
                </span>
              )}
              {profile?.xId && (
                <span className="social-pill x-twitter">
                  <AtSign size={12} /> X: {profile.xId}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Persona Switcher Box */}
        <div className="persona-settings-bar">
          <span className="persona-settings-title">Quick Focus & Persona Switcher:</span>
          <UserPersonaSelector profile={profile} onUpdateProfile={onUpdateProfile} />
        </div>
      </section>

      {/* Social Identity & Photo Customizer */}
      <section className="settings-section glass-card">
        <div className="card-heading-row">
          <div>
            <span className="eyebrow">Social Handles & Avatar</span>
            <h3>Profile Identity & Verification</h3>
          </div>
          <Share2 size={20} color="var(--volt)" />
        </div>

        <form className="social-update-form" onSubmit={handleSaveSocials}>
          <div className="social-input-row">
            <label>
              <AtSign size={16} /> Instagram Handle
            </label>
            <input
              type="text"
              placeholder="@athlete_fit"
              value={instaInput}
              onChange={(e) => setInstaInput(e.target.value)}
            />
          </div>

          <div className="social-input-row">
            <label>
              <AtSign size={16} /> X (Twitter) Handle
            </label>
            <input
              type="text"
              placeholder="@athlete_x"
              value={xInput}
              onChange={(e) => setXInput(e.target.value)}
            />
          </div>

          <div className="social-input-row">
            <label>
              <Upload size={16} /> Profile Picture (Upload Image or Paste URL)
            </label>
            <div className="file-or-url-wrap">
              <input
                type="text"
                placeholder="https://images.unsplash.com/... or paste image link"
                value={photoUrlInput}
                onChange={(e) => setPhotoUrlInput(e.target.value)}
              />
              <label className="upload-file-btn">
                <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
                <Upload size={14} /> Upload Device File
              </label>
            </div>
          </div>

          <button type="submit" className="primary-action small">
            Save Profile & Social Identity
          </button>
        </form>
      </section>

      {/* Dynamic Target Breakdown */}
      <section className="settings-section glass-card">
        <div className="card-heading-row">
          <div>
            <span className="eyebrow">Calculated Targets</span>
            <h3>Daily Nutrition & Performance Goals</h3>
          </div>
          <Settings size={20} color="var(--volt)" />
        </div>

        <div className="targets-summary-grid">
          <div className="target-summary-box">
            <span>Calorie Budget</span>
            <strong>{targets.calories} kcal</strong>
            <small>Target intake</small>
          </div>
          <div className="target-summary-box">
            <span>Protein</span>
            <strong>{targets.protein}g</strong>
            <small>Daily minimum</small>
          </div>
          <div className="target-summary-box">
            <span>Carbohydrates</span>
            <strong>{targets.carbs}g</strong>
            <small>Fuel & glycogen</small>
          </div>
          <div className="target-summary-box">
            <span>Healthy Fats</span>
            <strong>{targets.fats}g</strong>
            <small>Hormone support</small>
          </div>
          <div className="target-summary-box">
            <span>Daily Steps</span>
            <strong>{targets.steps.toLocaleString()}</strong>
            <small>NEAT target</small>
          </div>
          <div className="target-summary-box">
            <span>Hydration</span>
            <strong>{targets.water} Liters</strong>
            <small>Fluid target</small>
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <section className="settings-actions-section">
        <button className="secondary-action full" onClick={editProfile}>
          <Edit3 size={18} />
          <span>Edit Profile Questionnaire</span>
        </button>

        <button className="secondary-action full" onClick={resetWelcome}>
          <RefreshCw size={18} />
          <span>Replay Welcome Intro</span>
        </button>

        <button className="secondary-action full" onClick={onSignOut}>
          <LogOut size={18} />
          <span>Sign Out of Account</span>
        </button>

        <button
          className={`danger-action full ${confirmClear ? "confirm-active" : ""}`}
          onClick={handleClear}
        >
          <Trash2 size={18} />
          <span>{confirmClear ? "Click again to confirm clearing all records" : "Clear Saved Records"}</span>
        </button>
      </section>
    </div>
  );
}
