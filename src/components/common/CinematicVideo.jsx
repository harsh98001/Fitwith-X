import React from "react";

export default function CinematicVideo({
  src,
  poster,
  className = "",
  overlay = true,
}) {
  return (
    <div className={`cinematic-video-layer ${className}`}>
      <video
        className="cinematic-video-el"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
      {overlay && <div className="cinematic-video-veil" />}
    </div>
  );
}
