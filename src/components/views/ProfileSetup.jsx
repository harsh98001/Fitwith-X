import React, { useState } from "react";
import {
  ArrowRight,
  AtSign,
  Camera,
  Check,
  Dumbbell,
  Mail,
  Phone,
  Sparkles,
  Target,
  Upload,
  User,
  Utensils,
} from "lucide-react";
import {
  defaultProfile,
  FITNESS_GOALS,
  FITNESS_LEVELS,
  WORKOUT_SPLITS,
} from "../../constants/fitnessData";

export default function ProfileSetup({ initialProfile, onSave }) {
  const [profile, setProfile] = useState(initialProfile || defaultProfile);

  const updateProfile = (key) => (event) => {
    setProfile((current) => ({ ...current, [key]: event.target.value }));
  };

  function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((current) => ({ ...current, profilePic: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  }

  function submitProfile(event) {
    event.preventDefault();
    onSave({
      ...profile,
      name: profile.name.trim(),
      goal: profile.goal.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
      fitnessLevel: profile.fitnessLevel || "Intermediate",
      workoutSplit: profile.workoutSplit || "Push Pull Legs (PPL)",
      dietPreference: profile.dietPreference || "Non-Veg",
      profilePic: profile.profilePic || defaultProfile.profilePic,
      instagramId: profile.instagramId || "@athlete_fit",
      xId: profile.xId || "@athlete_x",
      hasBlueTick: profile.hasBlueTick !== undefined ? profile.hasBlueTick : true,
      subscriptionTier: profile.subscriptionTier || "pro",
    });
  }

  return (
    <main className="welcome-screen-root">
      <div className="welcome-backdrop-glow" />
      <form className="profile-setup-card glass-card" onSubmit={submitProfile}>
        <div className="setup-head">
          <div className="client-pill">
            <User size={15} />
            Athlete Onboarding & Calibration
          </div>
          <h1 className="setup-title">Personalize Your Fitness Engine</h1>
          <p className="setup-sub">
            Customize your avatar, targets, goals, and training split to generate precision macros and workout schedules.
          </p>
        </div>

        {/* Avatar Setup Row */}
        <div className="setup-avatar-preview-row">
          <div className="avatar-setup-preview">
            {profile.profilePic ? (
              <img src={profile.profilePic} alt="Preview" className="avatar-setup-img" />
            ) : (
              <div className="avatar-setup-fallback">{profile.name?.[0] || "A"}</div>
            )}
          </div>
          <div className="avatar-upload-inputs">
            <label className="upload-file-btn small">
              <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
              <Upload size={14} /> Upload Profile Photo
            </label>
            <input
              type="text"
              placeholder="Or paste image URL"
              value={profile.profilePic || ""}
              onChange={updateProfile("profilePic")}
              className="avatar-url-input"
            />
          </div>
        </div>

        <div className="setup-grid-fields">
          <div className="modern-input-group">
            <label htmlFor="setup-name">
              <User size={15} /> Full Name
            </label>
            <input
              id="setup-name"
              value={profile.name}
              onChange={updateProfile("name")}
              placeholder="e.g. Alex Rivera"
              required
            />
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-age">
              <Sparkles size={15} /> Age (years)
            </label>
            <input
              id="setup-age"
              type="number"
              min="12"
              max="100"
              value={profile.age}
              onChange={updateProfile("age")}
              placeholder="24"
              required
            />
          </div>

          <div className="modern-input-group full-span">
            <label htmlFor="setup-goal">
              <Target size={15} /> Primary Fitness Focus / Mode
            </label>
            <select
              id="setup-goal"
              className="modern-select"
              value={profile.goal}
              onChange={updateProfile("goal")}
              required
            >
              {FITNESS_GOALS.map((goal) => (
                <option key={goal.id} value={goal.name}>
                  {goal.name} — {goal.tagline}
                </option>
              ))}
            </select>
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-level">
              <Dumbbell size={15} /> Experience Level
            </label>
            <select
              id="setup-level"
              className="modern-select"
              value={profile.fitnessLevel}
              onChange={updateProfile("fitnessLevel")}
            >
              {FITNESS_LEVELS.map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {lvl.label}
                </option>
              ))}
            </select>
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-split">
              <Target size={15} /> Preferred Workout Split
            </label>
            <select
              id="setup-split"
              className="modern-select"
              value={profile.workoutSplit}
              onChange={updateProfile("workoutSplit")}
            >
              {WORKOUT_SPLITS.map((split) => (
                <option key={split.id} value={split.id}>
                  {split.label}
                </option>
              ))}
            </select>
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-diet">
              <Utensils size={15} /> Nutrition Preference
            </label>
            <select
              id="setup-diet"
              className="modern-select"
              value={profile.dietPreference}
              onChange={updateProfile("dietPreference")}
            >
              <option value="Non-Veg">Non-Vegetarian (Eggs, Chicken, Fish)</option>
              <option value="Veg">Vegetarian & Plant Powered (Paneer, Tofu, Soya)</option>
            </select>
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-insta">
              <AtSign size={15} /> Instagram Handle
            </label>
            <input
              id="setup-insta"
              value={profile.instagramId || ""}
              onChange={updateProfile("instagramId")}
              placeholder="@alex_fitx"
            />
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-x">
              <AtSign size={15} /> X (Twitter) Handle
            </label>
            <input
              id="setup-x"
              value={profile.xId || ""}
              onChange={updateProfile("xId")}
              placeholder="@alex_rivera"
            />
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-email">
              <Mail size={15} /> Email ID
            </label>
            <input
              id="setup-email"
              type="email"
              value={profile.email}
              onChange={updateProfile("email")}
              placeholder="athlete@example.com"
              required
            />
          </div>

          <div className="modern-input-group">
            <label htmlFor="setup-phone">
              <Phone size={15} /> Phone Number
            </label>
            <input
              id="setup-phone"
              type="tel"
              value={profile.phone}
              onChange={updateProfile("phone")}
              placeholder="+1 (555) 019-2834"
              required
            />
          </div>
        </div>

        <button className="primary-action full" type="submit">
          <span>Launch My Performance Dashboard</span>
          <ArrowRight size={20} />
        </button>
      </form>
    </main>
  );
}
