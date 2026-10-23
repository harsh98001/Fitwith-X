import React, { useState } from "react";

export default function CinematicVideo({
  src,
  poster,
  className = "",
  overlay = true,
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`cinematic-video-layer ${className}`}>
      {!hasError && src ? (
        <video
          className="cinematic-video-el"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setHasError(true)}
        />
      ) : (
        <div
          className="cinematic-poster-fallback"
          style={{
            backgroundImage: `url(${poster})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            width: "100%",
            height: "100%",
          }}
        />
      )}
      {overlay && <div className="cinematic-video-veil" />}
    </div>
  );
}
