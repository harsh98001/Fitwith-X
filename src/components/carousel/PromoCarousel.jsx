import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PROMO_CAMPAIGNS } from "../../constants/promoData";
import PromoModal from "./PromoModal";

export default function PromoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const videoRefs = useRef([]);

  const current = PROMO_CAMPAIGNS[currentIndex];

  useEffect(() => {
    if (isPaused) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROMO_CAMPAIGNS.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  function handlePrev() {
    setCurrentIndex((prev) => (prev === 0 ? PROMO_CAMPAIGNS.length - 1 : prev - 1));
  }

  function handleNext() {
    setCurrentIndex((prev) => (prev + 1) % PROMO_CAMPAIGNS.length);
  }

  function handleTouchStart(e) {
    setTouchStart(e.targetTouches[0].clientX);
  }

  function handleTouchMove(e) {
    setTouchEnd(e.targetTouches[0].clientX);
  }

  function handleTouchEnd() {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 50) {
      handleNext();
    } else if (distance < -50) {
      handlePrev();
    }
    setTouchStart(0);
    setTouchEnd(0);
  }

  return (
    <section
      className="promo-carousel-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Promotions and Featured Challenges"
    >
      <div className="promo-track">
        {PROMO_CAMPAIGNS.map((item, index) => {
          const isActive = index === currentIndex;
          return (
            <article
              key={item.id}
              className={`promo-slide ${isActive ? "active" : ""}`}
              aria-hidden={!isActive}
            >
              <div className="promo-media-wrapper">
                {item.videoUrl && isActive ? (
                  <video
                    ref={(el) => (videoRefs.current[index] = el)}
                    className="promo-video-bg"
                    src={item.videoUrl}
                    poster={item.posterImage}
                    autoPlay
                    loop
                    muted={isVideoMuted}
                    playsInline
                  />
                ) : (
                  <img
                    src={item.posterImage}
                    alt={item.title}
                    className="promo-img-bg"
                    loading="lazy"
                  />
                )}
                <div className="promo-gradient-overlay" />
              </div>

              <div className="promo-slide-content">
                <div className="promo-header-row">
                  <span
                    className="promo-badge"
                    style={{ backgroundColor: item.badgeColor }}
                  >
                    <Sparkles size={12} /> {item.badge}
                  </span>
                  <span className="promo-tag-pill">{item.tag}</span>
                </div>

                <h2 className="promo-title">{item.title}</h2>
                <p className="promo-subtitle">{item.subtitle}</p>

                <div className="promo-stats-row">
                  {item.stats?.map((stat, sIdx) => (
                    <div key={sIdx} className="promo-mini-stat">
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className="promo-cta-row">
                  <button
                    className="primary-action promo-cta-btn"
                    onClick={() => setSelectedCampaign(item)}
                  >
                    <Flame size={18} />
                    {item.ctaText}
                    <ArrowRight size={18} />
                  </button>
                  {item.secondaryCta && (
                    <button
                      className="secondary-action small promo-secondary-btn"
                      onClick={() => setSelectedCampaign(item)}
                    >
                      {item.secondaryCta}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div className="promo-controls-bar">
        <div className="promo-dots">
          {PROMO_CAMPAIGNS.map((_, idx) => (
            <button
              key={idx}
              className={`promo-dot ${idx === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            >
              {idx === currentIndex && (
                <span
                  className="promo-dot-progress"
                  style={{
                    animationDuration: isPaused ? "0s" : "6.5s",
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="promo-arrows">
          <button
            className="promo-arrow-btn"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
          >
            {isPaused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button
            className="promo-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous promo"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="promo-arrow-btn"
            onClick={handleNext}
            aria-label="Next promo"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <PromoModal
        campaign={selectedCampaign}
        isOpen={Boolean(selectedCampaign)}
        onClose={() => setSelectedCampaign(null)}
      />
    </section>
  );
}
