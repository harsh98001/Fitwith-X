import React from "react";
import { Trophy } from "lucide-react";
import { rankFromXp } from "../../constants/arenaData";

export default function XpHud({ xp = 0 }) {
  const rank = rankFromXp(xp);
  const prev = rank.title === "Rookie" ? 0 : rank.next === 700 ? 250 : rank.next === 1400 ? 700 : rank.next === 2400 ? 1400 : 2400;
  const span = Math.max(rank.next - prev, 1);
  const pct = Math.min(100, Math.round(((xp - prev) / span) * 100));

  return (
    <div className="xp-hud glass-card-3d">
      <div className="xp-hud-icon">
        <Trophy size={16} />
      </div>
      <div className="xp-hud-meta">
        <span className="eyebrow">Performance Tier</span>
        <strong>
          {rank.title} · {xp} PTS
        </strong>
        <div className="xp-hud-track">
          <div className="xp-hud-fill" style={{ width: `${pct}%` }} />
        </div>
        <small>{rank.next - xp} PTS to next tier advancement</small>
      </div>
    </div>
  );
}
