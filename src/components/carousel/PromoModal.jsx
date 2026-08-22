import React, { useState } from "react";
import { Check, Flame, Sparkles, Trophy } from "lucide-react";
import Modal from "../common/Modal";

export default function PromoModal({ campaign, isOpen, onClose }) {
  const [claimed, setClaimed] = useState(false);

  if (!campaign) return null;

  function handleClaim() {
    setClaimed(true);
    setTimeout(() => {
      setClaimed(false);
      onClose();
    }, 2000);
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={campaign.tag} maxWidth="640px">
      <div className="promo-modal-body">
        <div className="promo-modal-hero">
          <img src={campaign.posterImage} alt={campaign.title} className="promo-modal-img" />
          <div className="promo-modal-overlay">
            <span className="promo-badge" style={{ backgroundColor: campaign.badgeColor }}>
              {campaign.badge}
            </span>
            <h3>{campaign.title}</h3>
          </div>
        </div>

        <p className="promo-modal-desc">{campaign.subtitle}</p>

        <div className="promo-modal-stats-grid">
          {campaign.stats?.map((stat, idx) => (
            <div key={idx} className="promo-stat-item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="promo-features-section">
          <h4>
            <Sparkles size={16} color="var(--volt)" /> Key Highlights & Perks
          </h4>
          <ul className="promo-features-list">
            {campaign.features?.map((feat, idx) => (
              <li key={idx}>
                <Check size={16} color="var(--volt)" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="promo-modal-footer">
          <button
            className={`primary-action full ${claimed ? "claimed-success" : ""}`}
            onClick={handleClaim}
          >
            {claimed ? (
              <>
                <Trophy size={20} /> Access Granted! Redirecting...
              </>
            ) : (
              <>
                <Flame size={20} /> {campaign.ctaText}
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
