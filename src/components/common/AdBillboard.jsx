import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SPONSOR_ADS } from "../../constants/arenaData";

export default function AdBillboard({ onCta, compact = false }) {
  return (
    <section className={`ad-billboard-row ${compact ? "compact" : ""}`} aria-label="Partner drops">
      {SPONSOR_ADS.map((ad) => (
        <article
          key={ad.id}
          className="ad-billboard-card glass-card-3d"
          style={{ "--ad-accent": ad.accent }}
        >
          <img src={ad.image} alt="" className="ad-billboard-img" />
          <div className="ad-billboard-copy">
            <span className="ad-billboard-brand">
              <Sparkles size={12} /> {ad.brand}
            </span>
            <h4>{ad.title}</h4>
            {!compact && <p>{ad.copy}</p>}
            <button
              type="button"
              className="ad-billboard-cta"
              onClick={() => onCta?.(ad)}
            >
              {ad.cta} <ArrowUpRight size={14} />
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
