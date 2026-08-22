import React, { useState } from "react";
import {
  BadgeCheck,
  Brain,
  Briefcase,
  Check,
  Crown,
  Flame,
  HeartPulse,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Users,
  Video,
  Zap,
} from "lucide-react";
import {
  MENTAL_HEALTH_SAMPLE_REPORT,
  SUBSCRIPTION_TIERS,
} from "../../constants/subscriptionData";

export default function SubscriptionView({ profile, onUpdateProfile }) {
  const [selectedTier, setSelectedTier] = useState(profile?.subscriptionTier || "pro");
  const [activeTab, setActiveTab] = useState("plans"); // 'plans' | 'mentor' | 'mental-health'
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  function handleSubscribe(tier) {
    onUpdateProfile({
      ...profile,
      subscriptionTier: tier.id,
      hasBlueTick: tier.hasBlueTick,
      mentorAssigned:
        tier.id === "titan"
          ? "Master Coach Marcus (Olympic Strength & Longevity)"
          : tier.id === "pro"
          ? "Coach Sarah (Certified CSCS Nutritionist)"
          : null,
    });

    setCheckoutSuccess(true);
    setTimeout(() => setCheckoutSuccess(false), 3000);
  }

  const currentTierObj =
    SUBSCRIPTION_TIERS.find((t) => t.id === profile?.subscriptionTier) || SUBSCRIPTION_TIERS[1];

  return (
    <div className="subscription-view-content">
      {/* Top Banner */}
      <section className="subscription-hero glass-card">
        <div className="sub-hero-badge-row">
          <div className="client-pill">
            <Crown size={14} color="var(--amber)" /> Cult Membership & Mentorship
          </div>
          {profile?.hasBlueTick && (
            <span className="verified-status-chip">
              <BadgeCheck size={14} color="var(--volt)" /> VIP Verified Athlete
            </span>
          )}
        </div>

        <h2 className="sub-hero-title">
          SCALE YOUR PHYSIQUE, <span className="text-highlight">MIND & EXECUTIVE CAREER</span>
        </h2>
        <p className="sub-hero-desc">
          Inspired by Cult.fit Elite: Unlock 1-on-1 human mentorship, daily performance audits, biometric HRV mental stress balance reports, and high-performance career growth.
        </p>

        {/* Navigation Tabs */}
        <div className="sub-nav-tabs" role="tablist">
          <button
            className={`sub-tab-btn ${activeTab === "plans" ? "active" : ""}`}
            onClick={() => setActiveTab("plans")}
          >
            <Zap size={15} /> 3-Tier Membership Plans
          </button>
          <button
            className={`sub-tab-btn ${activeTab === "mentor" ? "active" : ""}`}
            onClick={() => setActiveTab("mentor")}
          >
            <Users size={15} /> Dedicated Mentor
          </button>
          <button
            className={`sub-tab-btn ${activeTab === "mental-health" ? "active" : ""}`}
            onClick={() => setActiveTab("mental-health")}
          >
            <Brain size={15} /> Mental Health & Career Reports
          </button>
        </div>
      </section>

      {/* Success Notification Banner */}
      {checkoutSuccess && (
        <div className="checkout-success-alert glass-card">
          <BadgeCheck size={26} color="var(--volt)" />
          <div>
            <strong>Plan Activated Successfully!</strong>
            <p>
              Your VIP Verified Blue Tick has been issued and your dedicated mentor has been notified.
            </p>
          </div>
        </div>
      )}

      {/* 1. 3-TIER PRICING CARDS */}
      {activeTab === "plans" && (
        <div className="subscription-tiers-grid">
          {SUBSCRIPTION_TIERS.map((tier) => {
            const isCurrent = (profile?.subscriptionTier || "pro") === tier.id;

            return (
              <article
                key={tier.id}
                className={`tier-card glass-card ${tier.isPopular ? "popular" : ""} ${isCurrent ? "current-active" : ""}`}
              >
                {tier.badge && (
                  <div
                    className="tier-badge-top"
                    style={{ backgroundColor: tier.badgeColor }}
                  >
                    <Sparkles size={11} /> {tier.badge}
                  </div>
                )}

                <div className="tier-header">
                  <h3 className="tier-name">{tier.name}</h3>
                  <p className="tier-tagline">{tier.tagline}</p>
                  <div className="tier-price-row">
                    <strong className="price-usd">{tier.priceUSD}</strong>
                    <span className="price-period">{tier.period}</span>
                    <span className="price-inr">({tier.priceINR})</span>
                  </div>
                </div>

                <div className="tier-perks-list">
                  <span className="perks-title">What is Included:</span>
                  <ul>
                    {tier.perks.map((perk, idx) => (
                      <li key={idx}>
                        <Check size={16} color="var(--volt)" />
                        <span>{perk}</span>
                      </li>
                    ))}
                    {tier.lockedPerks.map((locked, idx) => (
                      <li key={idx} className="locked-perk">
                        <Lock size={14} color="var(--slate-dim)" />
                        <span>{locked}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`primary-action full tier-cta-btn ${isCurrent ? "active-plan" : ""}`}
                  onClick={() => handleSubscribe(tier)}
                >
                  {isCurrent ? (
                    <>
                      <Check size={18} /> Active Membership
                    </>
                  ) : (
                    <>
                      <Zap size={18} /> Upgrade to {tier.name}
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* 2. DEDICATED MENTOR SECTION */}
      {activeTab === "mentor" && (
        <div className="mentor-overview-section glass-card">
          <div className="card-heading-row">
            <div>
              <span className="eyebrow">1-on-1 Human Accountability</span>
              <h3>Your Dedicated Fitness Mentor</h3>
            </div>
            <Users size={22} color="var(--volt)" />
          </div>

          <div className="mentor-profile-card">
            <div className="mentor-avatar-box">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
                alt="Mentor"
                className="mentor-img"
              />
              <span className="mentor-online-badge">ONLINE</span>
            </div>

            <div className="mentor-details">
              <h4>{profile?.mentorAssigned || "Coach Marcus (Olympic Strength Lead)"}</h4>
              <p className="mentor-bio">
                CSCS Certified Strength Coach & Clinical Sports Nutritionist with 8+ years coaching athletes, tech executives, and competitive lifters.
              </p>

              <div className="mentor-stats-row">
                <div><strong>4.9 ★</strong><span>Rating</span></div>
                <div><strong>1,240+</strong><span>Athletes Mentored</span></div>
                <div><strong>&lt; 15 mins</strong><span>Avg Reply Time</span></div>
              </div>

              <div className="mentor-contact-actions">
                <button
                  className="primary-action small"
                  onClick={() => alert("Direct WhatsApp Mentor Hotline active for Pro & Titan members.")}
                >
                  <MessageSquare size={16} /> Direct Message Mentor
                </button>
                <button
                  className="secondary-action small"
                  onClick={() => alert("1-on-1 Zoom Consultation Booking open for Sunday.")}
                >
                  <Video size={16} /> Book 1-on-1 Zoom Call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MENTAL HEALTH & CAREER GROWTH REPORTS */}
      {activeTab === "mental-health" && (
        <div className="mental-health-reports-section glass-card">
          <div className="card-heading-row">
            <div>
              <span className="eyebrow">Mind & Executive Performance</span>
              <h3>Daily Mental Health & Career Synergy Report</h3>
            </div>
            <Brain size={22} color="var(--track-red)" />
          </div>

          <p className="mental-health-sub">
            Physical strength fuels cognitive output. Titan members receive continuous HRV, neural recovery, and executive focus window projections.
          </p>

          <div className="mental-metrics-grid">
            <div className="mental-metric-box">
              <HeartPulse size={20} color="var(--track-red)" />
              <div>
                <span>HRV & Stress Score</span>
                <strong>{MENTAL_HEALTH_SAMPLE_REPORT.hrvStatus}</strong>
                <small>{MENTAL_HEALTH_SAMPLE_REPORT.stressScore}</small>
              </div>
            </div>

            <div className="mental-metric-box">
              <Brain size={20} color="var(--volt)" />
              <div>
                <span>Cognitive Recovery</span>
                <strong>{MENTAL_HEALTH_SAMPLE_REPORT.cognitiveRecovery}</strong>
                <small>Neural Readiness</small>
              </div>
            </div>

            <div className="mental-metric-box">
              <Briefcase size={20} color="var(--amber)" />
              <div>
                <span>Career Flow Score</span>
                <strong>{MENTAL_HEALTH_SAMPLE_REPORT.careerFocusScore}</strong>
                <small>High Leverage State</small>
              </div>
            </div>
          </div>

          <div className="mental-insights-box">
            <h4>
              <Sparkles size={16} color="var(--volt)" /> Daily AI & Mentor Insights
            </h4>
            <ul>
              {MENTAL_HEALTH_SAMPLE_REPORT.insights.map((ins, idx) => (
                <li key={idx}>
                  <Check size={16} color="var(--volt)" />
                  <span>{ins}</span>
                </li>
              ))}
            </ul>

            <div className="mentor-daily-quote">
              <p>{MENTAL_HEALTH_SAMPLE_REPORT.mentorNote}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
