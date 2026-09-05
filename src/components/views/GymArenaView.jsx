import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  CalendarClock,
  Flame,
  MapPin,
  Play,
  Radio,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import {
  GYM_STATIONS,
  LIVE_CLASSES,
  PR_BOARD,
  VIDEO_WALL,
} from "../../constants/arenaData";
import GymScene3D from "../scene/GymScene3D";
import AdBillboard from "../common/AdBillboard";
import XpHud from "../common/XpHud";

export default function GymArenaView({
  profile,
  setTab,
  xp,
  onBookClass,
  onClaimAd,
}) {
  const [stationId, setStationId] = useState("platform");
  const [playingId, setPlayingId] = useState(VIDEO_WALL[0].id);
  const station = useMemo(
    () => GYM_STATIONS.find((s) => s.id === stationId) || GYM_STATIONS[0],
    [stationId]
  );
  const playing = VIDEO_WALL.find((v) => v.id === playingId) || VIDEO_WALL[0];
  const floorLoad = Math.round(
    GYM_STATIONS.reduce((sum, s) => sum + s.occupancy, 0) / GYM_STATIONS.length
  );

  return (
    <div className="gym-arena-view">
      <section className="arena-hero-stage glass-card-3d">
        <GymScene3D mode="full" accentStation={stationId} />
        <div className="arena-hero-hud">
          <div className="arena-live-chip">
            <Radio size={13} /> LIVE 3D FLOOR MODEL
          </div>
          <h1>
            {profile?.name?.split(" ")[0] || "Athlete"}, step onto the{" "}
            <span className="text-highlight">Neon Arena</span>
          </h1>
          <p>
            A working 3D gym floor for daily gymmers — orbit the plates, pick a
            station, lock a class, and chase the PR wall.
          </p>
          <div className="arena-hero-stats">
            <div>
              <strong>{floorLoad}%</strong>
              <span>Floor density</span>
            </div>
            <div>
              <strong>6</strong>
              <span>Lit stations</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Copilot on</span>
            </div>
          </div>
        </div>
        <div className="arena-hero-side">
          <XpHud xp={xp} />
          <div className="arena-occupancy glass-card">
            <Users size={16} color="var(--volt)" />
            <div>
              <strong>HQ occupancy {floorLoad}%</strong>
              <span>Peak window 18:00–20:30</span>
            </div>
          </div>
        </div>
      </section>

      <section className="arena-station-grid">
        {GYM_STATIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`arena-station-card glass-card-3d ${
              item.id === stationId ? "active" : ""
            }`}
            onClick={() => setStationId(item.id)}
            style={{ "--station-color": item.color }}
          >
            <img src={item.poster} alt="" />
            <div>
              <span className="eyebrow">{item.zone}</span>
              <strong>{item.name}</strong>
              <div className="arena-occ-track">
                <div style={{ width: `${item.occupancy}%` }} />
              </div>
              <small>{item.occupancy}% live load · {item.load}</small>
            </div>
          </button>
        ))}
      </section>

      <section className="arena-focus-split">
        <article className="arena-focus-player glass-card-3d">
          <video
            key={station.id}
            className="arena-focus-video"
            src={station.video}
            poster={station.poster}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="arena-focus-copy">
            <span className="eyebrow" style={{ color: station.color }}>
              {station.zone}
            </span>
            <h2>{station.name}</h2>
            <p>{station.cue}</p>
            <div className="arena-focus-actions">
              <button className="primary-action" onClick={() => setTab("plan")}>
                <Zap size={16} /> Load this movement
              </button>
              <button className="secondary-action" onClick={() => setTab("tracking")}>
                Log a set <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </article>

        <article className="arena-class-board glass-card">
          <div className="card-heading-row">
            <div>
              <span className="eyebrow">Tonight on the floor</span>
              <h3>Live class radar</h3>
            </div>
            <CalendarClock size={18} color="var(--track-red)" />
          </div>
          <ul className="arena-class-list">
            {LIVE_CLASSES.map((cls) => (
              <li key={cls.id}>
                <div>
                  <strong>{cls.name}</strong>
                  <span>
                    {cls.time} · {cls.coach} · {cls.intensity}
                  </span>
                </div>
                <button
                  type="button"
                  className={`arena-book-btn tag-${cls.tag.toLowerCase()}`}
                  onClick={() => onBookClass(cls)}
                >
                  {cls.tag === "WAITLIST" ? "Join waitlist" : "Book"}
                  <small>{cls.spots} spots</small>
                </button>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="arena-lower-grid">
        <article className="arena-pr-wall glass-card">
          <div className="card-heading-row">
            <div>
              <span className="eyebrow">Gym lovers board</span>
              <h3>Tonight’s PR wall</h3>
            </div>
            <Trophy size={18} color="var(--amber)" />
          </div>
          <ol>
            {PR_BOARD.map((row, i) => (
              <li key={`${row.name}-${row.lift}`} className={row.name === "You" ? "you" : ""}>
                <span className="pr-rank">{i + 1}</span>
                <div>
                  <strong>{row.name}</strong>
                  <span>
                    {row.lift} · {row.gym}
                  </span>
                </div>
                <em>{row.kg === "—" ? "—" : `${row.kg} kg`}</em>
              </li>
            ))}
          </ol>
        </article>

        <article className="arena-video-wall glass-card">
          <div className="card-heading-row">
            <div>
              <span className="eyebrow">Cinematic wall</span>
              <h3>Unique floor films</h3>
            </div>
            <Play size={18} color="var(--volt)" />
          </div>
          <video
            key={playing.id}
            className="arena-wall-main"
            src={playing.src}
            poster={playing.poster}
            autoPlay
            muted
            loop
            playsInline
            controls
          />
          <div className="arena-wall-thumbs">
            {VIDEO_WALL.map((clip) => (
              <button
                key={clip.id}
                type="button"
                className={clip.id === playingId ? "active" : ""}
                onClick={() => setPlayingId(clip.id)}
              >
                <img src={clip.poster} alt="" />
                <span>{clip.tag}</span>
              </button>
            ))}
          </div>
        </article>
      </section>

      <AdBillboard
        onCta={(ad) => {
          if (ad.id === "ad-pass") setTab("subscribe");
          else onClaimAd?.(ad);
        }}
      />

      <section className="arena-map-strip glass-card">
        <MapPin size={18} color="var(--lime)" />
        <div>
          <strong>Fitwith X HQ · Cyber Dark Floor</strong>
          <span>Open 05:00–00:00 · Mentors on-site after 17:00 · Ice bay last call 22:30</span>
        </div>
        <button className="secondary-action small" onClick={() => setTab("home")}>
          <Activity size={14} /> Back to HUD
        </button>
        <button className="primary-action small" onClick={() => setTab("reels")}>
          <Flame size={14} /> Watch floor reels
        </button>
      </section>
    </div>
  );
}
